---
title: "State Management"
description: "Zustand store architecture, slices, the order draft hook, sync refresh, and cache invalidation"
sidebar_position: 7
---

# State Management

Nuclear uses **Zustand 5** for global state management with a slice-based architecture. The most complex piece of state management is the `useOrderDraft` hook — a local state machine for order editing that spans ~16 files.

## Zustand Store (`useAppStore`)

The main store is defined in `src/stores/appStore.ts` and uses the slice pattern for modularity.

### Store Slices

Each domain has its own slice providing initial state and actions:

| Slice | File | State Managed |
|-------|------|--------------|
| `rooms` | `rooms.slice.ts` | Dining rooms configuration |
| `tables` | `tables.slice.ts` | Table state, availability, and assignment |
| `orders` | `orders.slice.ts` | Open orders (OPEN status only) |
| `lineItems` | `line-items.slice.ts` | Line items keyed by order ID |
| `menu` | `menu.slice.ts` | Profiles, categories, items, modifier groups, sub-menus |
| `printers` | `printers.slice.ts` | Printer configurations |
| `terminalPrinters` | `terminal-printers.slice.ts` | Per-terminal printer-to-zone assignments |
| `payments` | `payments.slice.ts` | Payments for current shift |
| `permissions` | `permissions.slice.ts` | Current user's permission set |
| `settings` | `settings.slice.ts` | Tax rates, CC config, order entry config, chip reader |
| `sync` | `sync.slice.ts` | Sync progress, timestamps, errors |
| `expressOrderTypes` | `express-order-types.slice.ts` | Express order type configuration |
| `linecuts` | `linecuts.slice.ts` | Void/comp/discount reason definitions |
| `functionButtons` | `function-buttons.slice.ts` | Configurable function button layouts |

### Action Patterns

Each slice provides CRUD-style actions:

```typescript
// Example: orders slice
setOrders(orders)              // Replace all orders
addOrUpdateOrders(orders)      // Upsert — add new or update existing
removeOrders(orderIds)         // Remove by IDs
```

### Reading Store State

Components read state via the `useAppStore` hook with selectors:

```typescript
// In a React component
const orders = useAppStore((state) => state.orders);
const tables = useAppStore((state) => state.tables);
const permissions = useAppStore((state) => state.currentUserPermissions);
```

### Memoized Selectors

Derived data is computed via selectors in `src/stores/selectors.ts` and `src/stores/selectors/`:

```typescript
// Example: get the order for a specific table
const orderForTable = useAppStore((state) =>
  state.orders.find((o) => o.table?.id === tableId)
);
```

### Store Access Outside React

The store is accessible outside React components (in services, SyncManager, etc.):

```typescript
import { useAppStore } from '@/stores';

// Read current state
const state = useAppStore.getState();

// Update state
useAppStore.getState().setOrders(newOrders);
```

This is used extensively by the SyncManager, WebSocket handlers, and service layer.

## Order Draft Hook (`useOrderDraft`)

The `useOrderDraft` hook manages the **local editing state** for an order — items, modifiers, notes, holds, linecuts, splits, and pricing that are being assembled before being sent to the server.

### Architecture

The hook is split across ~16 files for maintainability:

```
hooks/
├── useOrderDraft.ts              # Main hook (orchestration)
├── useOrderDraft.types.ts        # Type definitions
├── useOrderDraft.reducer.ts      # State machine / reducer
├── useOrderDraft.items.ts        # Add, remove, update, clone items
├── useOrderDraft.sending.ts      # Send items to server
├── useOrderDraft.pricing.ts      # Price calculation (dual columns)
├── useOrderDraft.taxes.ts        # Tax computation (exclusive + inclusive)
├── useOrderDraft.totals.ts       # Order total calculation
├── useOrderDraft.gratuity.ts     # Auto-gratuity logic
├── useOrderDraft.linecuts.ts     # Void/comp/discount operations
├── useOrderDraft.split.ts        # Item splitting
├── useOrderDraft.split-modifiers.ts  # Split with modifier handling
├── useOrderDraft.unsplit-local.ts    # Local unsplit operations
├── useOrderDraft.unsplit-helpers.ts  # Unsplit utilities
├── useOrderDraft.hydration.ts    # Rehydrate from server state
├── useOrderDraft.reconcile.ts    # Reconcile local <-> server
├── useOrderDraft.converters.ts   # Convert draft -> API format
├── useOrderDraft.requests.ts     # Build API request payloads
├── useOrderDraft.pending-replay.ts # Replay pending items after send
└── useOrderDraft.utils.ts        # Shared utilities
```

### Core State Shape

```typescript
interface OrderDraftState {
  orderId: string | null;           // Server order ID
  items: DraftLineItem[];           // All line items (sent + unsent)
  guestCount: number;
  orderName?: string;               // Express order name
  selectedSeat: number | null;      // Currently active seat
  orderType?: string;               // TABLE, TAB, EXPRESS, etc.
  // Pricing state
  subtotal: number;
  ccSubtotal: number;
  taxTotal: number;
  ccTaxTotal: number;
  total: number;
  ccTotal: number;
  // Gratuity
  gratuityAmount?: number;
  gratuityType?: GratuityType;
}
```

### Key Operations

| Operation | File | Description |
|-----------|------|-------------|
| `addItem()` | `items.ts` | Add a menu item with modifiers to the draft |
| `removeItem()` | `items.ts` | Remove an unsent item from the draft |
| `updateItemQty()` | `items.ts` | Change item quantity |
| `cloneItem()` | `items.ts` | Duplicate an item with all modifiers |
| `sendItems()` | `sending.ts` | Send unsent items to the server |
| `holdItem()` | `items.ts` | Mark an item as held (delay printing) |
| `fireItem()` | `items.ts` | Fire a held item for immediate printing |
| `voidItem()` | `linecuts.ts` | Void a sent item |
| `compItem()` | `linecuts.ts` | Comp a sent item |
| `discountItem()` | `linecuts.ts` | Apply a discount to an item |
| `splitItem()` | `split.ts` | Split an item for separate billing |
| `unsplitItem()` | `unsplit-local.ts` | Unsplit a previously split item |
| `reconcile()` | `reconcile.ts` | Sync local draft with server state |

### Reconciliation

After sending items, the draft must be reconciled with the server's response:

1. Server returns the saved order with server-generated IDs
2. `reconcile()` maps `tempId` → `backendId` for each item
3. Server-calculated values (tax, totals) replace local estimates
4. Any server-rejected items are flagged or removed

### Pending Replay

If items were sent but the response was lost (network drop during send):

1. On next order load, `pending-replay.ts` detects unconfirmed items
2. Items are replayed against the current server state
3. Duplicates are detected via idempotency keys

## Employee Preferences

Per-employee layout preferences are stored in the Zustand store and synced to the server:

```typescript
interface EmployeePreferences {
  cart_position: 'left' | 'right';
  menu_position: 'left' | 'right';
  theme: 'LIGHT' | 'DARK';
  modifier_dialog_mode?: 'DRILLDOWN' | 'INLINE_EXPANDED';
}
```

Preferences are:
- Loaded on login via `syncEmployeePreferences()`
- Applied immediately (theme changes, layout shifts)
- Follow the employee across terminals
- Cleared on logout (terminal reverts to defaults)

## Sync Refresh Cycle

The `SyncManager` triggers periodic full refreshes to keep the store current.

### Debounce

Full syncs are debounced to every **30 seconds**:

```typescript
const DEBOUNCE_MS = 30_000;
```

### Refresh Triggers

| Trigger | Action |
|---------|--------|
| WebSocket reconnect | Full sync of all entities |
| 30-second timer | Full sync (if connected) |
| Push event received | Targeted update (single entity) |
| Menu change notification | Debounced menu refresh (1 second) |
| Employee update push | Re-check permissions, possibly force re-login |

### Cache Invalidation

On full refresh:
1. Fresh data from the server replaces the entire entity set in the Zustand store
2. SQLite cache is updated to match
3. Components re-render with new data

On push event (targeted update):
```typescript
// Single order updated via push
store.addOrUpdateOrders([updatedOrder]);
// SQLite cache also updated
await cacheOrderWithLineItems(order, lineItems);
```

## Per-Order Sync Tracking

The store tracks in-flight sync operations per order to prevent race conditions:

```typescript
ordersSyncingById: Record<string, number>; // orderId -> count of in-flight syncs

beginOrderSync(orderId)  // Increment counter
endOrderSync(orderId)    // Decrement counter
```

When `ordersSyncingById[orderId] > 0`, the UI shows a syncing indicator and may defer certain operations (like sending new items) to avoid conflicts.

## Employee WebSocket Handlers

When the server pushes employee updates, specialized handlers (`sync.ws-handlers.employees.ts`) manage:

- **Permission changes** — If the current employee's permissions change, Nuclear forces a re-login
- **Employee deletion** — If the current employee is deleted, Nuclear logs out
- **Role-scoped permissions** — Per-role permission caches are updated
- **Serialized updates** — Rapid updates for the same employee are serialized to prevent race conditions

## Next Steps

- **[Services Reference](/developer/services-reference)** — See the full service catalog and the Rust bridge.
- **[Data Flow](/developer/data-flow)** — Understand WebSocket communication and offline sync.
