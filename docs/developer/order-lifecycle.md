---
title: "Order Lifecycle"
description: "Order creation, item entry, kitchen send, hold system, payment, and close"
sidebar_position: 4
---

# Order Lifecycle

This document traces the full lifecycle of an order in Nuclear — from creation through payment and close. It covers the order state machine, line item states, the hold system, and the void/comp/discount flow.

## Order States

Orders use a simple top-level status model:

```mermaid
stateDiagram-v2
    [*] --> OPEN: createOrder()
    OPEN --> CLOSED: Full payment received
    OPEN --> OPEN: Items added, sent, voided, comped
```

| Status | Description |
|--------|-------------|
| `OPEN` | Active order — items can be added, modified, voided, and paid |
| `CLOSED` | Order fully paid and closed — removed from active memory |

:::note
The Zustand store only holds `OPEN` orders in memory. Closed orders are available via server API for history and reporting.
:::

## Order Types

Nuclear supports several order types:

| Type | Service Mode | Description |
|------|-------------|-------------|
| `TABLE` | Table service | Linked to a physical table |
| `TAB` | Fast bar | Bar tab with pre-authorized card |
| `EXPRESS` | Express mode | Counter-service order with subtypes |
| `ONLINE_ORDER` | External | Order from online ordering platform |
| `MOBILE_ORDER` | External | Order from mobile app |

### Express Order Subtypes

Express orders include a subtype configured by the restaurant:

- `DELIVERY`, `CARRYOUT`, `TO_GO`, `QUICK` (dine-in)
- Custom types defined by management

## Lifecycle Flow

```mermaid
sequenceDiagram
    participant UI as React UI
    participant Draft as useOrderDraft
    participant Service as OrdersService
    participant WS as WebSocket
    participant Server as Cloud Server
    participant Printer as Kitchen Printer

    UI->>Draft: openOrder(tableId)
    Draft->>Service: createOrder(request)
    Service->>WS: orders.create
    WS->>Server: Create order
    Server->>WS: Push order.created event
    WS->>Draft: Reconcile with server state

    UI->>Draft: addItem(menuItem)
    Note over Draft: Item added locally (unsent)

    UI->>Draft: sendItems()
    Draft->>Service: updateOrder(items)
    Service->>WS: orders.update
    WS->>Server: Save items
    Server->>WS: Push line_items events
    Server->>Printer: Kitchen tickets printed

    UI->>Draft: processPayment()
    Draft->>Service: storePayment(payment)
    Service->>WS: payments.store
    Server->>Server: Close order (if fully paid)
    Server->>WS: Push order.closed event
```

## Order Creation

Orders are created through `OrdersService.createOrder()`:

```typescript
// src/services/order/order.types.ts
interface CreateOrderRequest {
  table_id?: string;              // For table service
  order_type?: string;             // For express orders
  order_type_details?: {           // Express order metadata
    express_order_type_id: string;
    express_order_type_name: string;
    order_name?: string;
  };
  guest_count?: number;
  employee_id: string;
  line_items?: CreateLineItem[];
  customer_info?: CreateOrderCustomerInfo;
  scheduled_at?: string;           // For scheduled orders
}
```

### Creation by Service Mode

- **Table service** — Order linked to a `table_id`, seats created by `guest_count`
- **Express mode** — Order has `order_type` and `order_type_details` with customer name
- **Fast bar** — Tab order with optional pre-authorized card
- **Scheduled** — Express order with a `scheduled_at` timestamp for future pickup/delivery

### Optimistic Creation

1. Service calls `executeOrQueue('orders.create', payload)`
2. If online, server responds with the created order (server-generated ID)
3. Order added to Zustand store via `addOrUpdateOrders()`
4. Appears in table grid / express queue immediately
5. If offline, queued for sync with a temporary local ID

## Line Item States

Line items progress through several states during their lifecycle:

```mermaid
stateDiagram-v2
    [*] --> Unsent: addItem()
    Unsent --> Sent: sendItems()
    Sent --> Printed: Kitchen ticket printed
    Unsent --> Removed: removeItem() (pre-send)
    Sent --> Voided: voidItem()
    Sent --> Comped: compItem()
    Sent --> Discounted: discountItem()
```

| State | Description |
|-------|-------------|
| **Unsent** | Item exists only in the local draft. Can be freely edited, moved, or removed. |
| **Sent** | Item sent to the server. Appears on kitchen tickets. Cannot be simply removed. |
| **Printed** | Kitchen ticket printed for this item. |
| **Voided** | Item removed from the order total with audit record. |
| **Comped** | Item zeroed out with audit record. |
| **Discounted** | Item price reduced by a predefined amount or percentage. |

### Draft Line Items (`DraftLineItem`)

The `useOrderDraft` hook manages items in a local draft state:

```typescript
// src/hooks/useOrderDraft.types.ts
interface DraftLineItem {
  tempId: string;                    // Client-generated UUID
  backendId?: string;                // Server ID (set after send)
  menuItemId: string;                // Menu item reference
  name: string;
  qty: number;
  price: number;                     // Cash price
  ccPrice: number;                   // Credit card price
  modifiers: DraftModifier[];
  note?: string;
  seat: number | null;               // null = unassigned
  courseNumber: number | null;
  isSent: boolean;                   // Has been sent to server
  taxIds: RustMenuItemTaxId[];
  // Open price fields
  isOpenPrice?: boolean;
  openPriceManagerId?: string;
  // Gift card fields
  isGcItem?: boolean;
  gcNumber?: string;
  // Linecut fields
  linecutId?: string;
  linecutType?: 'VOID' | 'COMP' | 'DISCOUNT';
  linecutStatus?: 'NEW' | 'OLD' | 'UPDATED';
  // Hold fields
  isHeld?: boolean;
  holdDurationMinutes?: number | null;
  holdDelayedUntil?: string | null;
  // Split fields
  pendingSplit?: boolean;
  pendingUnsplit?: boolean;
  // Tax removal
  removeTax?: boolean;
  priceChangeManagerId?: string;
}
```

## Sending Items to Kitchen

When the user taps **Send**, the `useOrderDraft.sending.ts` module:

1. Collects all unsent items from the draft
2. Converts them to the server's `UpdateLineItem` format via `useOrderDraft.converters.ts`
3. Calls `OrdersService.updateOrder()` with the new items
4. Marks items as `isSent: true` locally
5. Server processes items and triggers kitchen ticket printing
6. Response reconciliation maps `tempId` → `backendId`

### Hold and Fire During Send

Items marked as held are sent to the server but flagged for delayed printing:

- **Immediate items** — Print on kitchen tickets right away
- **Held items** — Stored on server with hold state, not printed
- **Timed holds** — Include `holdDelayedUntil` timestamp for automatic firing

## Hold System

The hold system uses a state machine for each held item:

```mermaid
stateDiagram-v2
    [*] --> Held: holdItem()
    Held --> DelayedUntil: setHoldTimer(minutes)
    DelayedUntil --> Claimed: Scheduler claims (120s TTL)
    Claimed --> Printed: Print succeeds
    Claimed --> DelayedUntil: Claim expires (TTL)
    Held --> Fired: fireItem()
    Fired --> Printed: Print succeeds
```

### Print Status Codes

| Code | Status | Description |
|------|--------|-------------|
| `U` | Unsent | Item not yet sent to kitchen |
| `H` | Held | Held, waiting for manual fire or timer |
| `C` | Claimed | Claimed by a terminal for printing |
| `F` | Fired | Manually fired by user |
| `P` | Printed | Successfully printed on kitchen printer |

### Claim System

See the [Kitchen Printing](/developer/kitchen-printing) developer doc for full details on the claim system and cross-terminal coordination.

## Void / Comp / Discount (Linecuts)

Linecuts modify sent items without removing them from the order record:

| Type | Effect | Use Case |
|------|--------|----------|
| **Void** | Item removed from order total | Wrong item, customer changed mind |
| **Comp** | Item zeroed out but stays on order | Manager comp, guest satisfaction |
| **Discount** | Price reduced by amount or percentage | Promotional discount, loyalty |

Each linecut requires:
- A `linecutId` referencing a predefined reason (configured by management)
- Manager authorization (depending on permission settings)

## Item Operations

### Splitting Items

Items can be split for shared billing:

```typescript
// Split a line item into N equal portions
splitItem(lineItemId, numSplits);

// Unsplit a previously split item
unsplitItem(lineItemId);
```

### Cloning Items

Duplicate items with all modifiers:

```typescript
// Clone a single item
cloneItem(lineItemId);

// Clone multiple items
cloneItems(lineItemIds);
```

### Open Price Items

Items without fixed prices require custom price entry:

1. User taps an open-price menu item
2. Enters the price via keypad
3. Manager authorization may be required (`MANAGE_OPEN_PRICE_ITEM` permission)
4. Item added with `isOpenPrice: true` and `openPriceManagerId`

### Tax Removal

Tax can be removed from individual items:

1. Select the item
2. Apply tax removal
3. Manager authorization may be required
4. `removeTax: true` set on the line item

## Payment and Close

See the [Payment System](/developer/payment-system) doc for the full payment flow. Summary:

1. A sale/check is created for the items being paid
2. Payment is processed (cash, card, gift card, custom type)
3. When all items are paid, the order status changes to `CLOSED`
4. The order is removed from the Zustand store (available via server API for history)

## Next Steps

- **[Payment System](/developer/payment-system)** — Deep dive into payment processing, EMV integration, and split payments.
- **[Kitchen Printing](/developer/kitchen-printing)** — Technical details of print routing, the hold scheduler, and the claim system.
