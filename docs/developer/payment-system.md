---
title: "Payment System"
description: "Payment types, EMV integration, dual pricing, surcharges, tips, and split payments"
sidebar_position: 5
---

# Payment System

Nuclear's payment system handles cash, credit card, gift card, tab, and custom payment types. It includes EMV terminal integration with both PAX and Ingenico devices, dual pricing support, tip management, and flexible split-payment architecture.

## Payment Types

| Type | Constant | Description |
|------|----------|-------------|
| Cash | `CASH` | Cash payment with change calculation |
| Credit Card | `CREDIT_CARD` | EMV terminal (chip/tap/swipe) via PAX or Ingenico |
| Gift Card | `GIFT_CARD` | Stored-value card redemption |
| Tab | `TAB` | Pre-authorized card held for bar tabs |
| Custom | Configurable | Restaurant-defined custom payment types |

## Service Architecture

Payment processing is distributed across several modules:

```
services/payments/
├── payments.service.ts                    # Core payment CRUD operations
├── credit-card-payment.orchestrator.ts    # CC payment flow orchestration
├── credit-card-payment.machine.ts         # CC payment state machine
├── card-terminal.flow.ts                  # EMV terminal communication
├── pending-credit-card-payment.storage.ts # Recovery for interrupted CC payments
├── offline-card-upload-sync.service.ts    # Store-and-forward CC sync
├── pending-offline-card-upload.storage.ts # Offline CC transaction storage
├── pending-tip-recovery.ts               # Failed tip adjustment recovery
├── pending-local-payment-recovery.ts      # Interrupted local payment recovery
└── index.ts

services/checkout/checkout.service.ts      # Checkout flow orchestration
services/batch/                            # Credit card batch settlement
services/sales/                            # Sale/check management
services/gift-card/                        # Gift card operations
```

## Cash Payments

Cash payments are the simplest flow:

```mermaid
sequenceDiagram
    participant UI as Payment Screen
    participant Service as PaymentsService
    participant WS as WebSocket

    UI->>Service: storePayment({type: CASH, amount, cash_received})
    Service->>WS: payments.store
    WS-->>Service: Payment confirmed
    Service->>UI: Show change due
    Note over UI: Order closes if fully paid
```

### Fast Cash

For counter service, a fast-cash mode combines sale creation and payment in one step, minimizing the number of taps required.

## Credit Card Payments (EMV)

Credit card payments involve a multi-step flow between the POS, the EMV terminal, and the payment processor.

### Supported EMV Terminals

| Device Family | Protocol | Notes |
|--------------|----------|-------|
| **PAX** (S300, S80) | PosLink | Primary integration — most features supported |
| **Ingenico** (Lane, Desk series) | Supported | Full chip/tap/swipe support |

The Rust `credit_card_plugin.rs` module handles direct communication with EMV hardware via Tauri commands.

### Credit Card Payment State Machine

The flow uses a state machine defined in `credit-card-payment.machine.ts`:

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Initiating: startPayment()
    Initiating --> WaitingForCard: Terminal ready
    WaitingForCard --> Processing: Card presented
    Processing --> TipEntry: Auth approved (tips enabled)
    Processing --> Approved: Auth approved (no tips)
    TipEntry --> Approved: Tip entered/skipped
    Approved --> Complete: Payment stored
    Processing --> Declined: Auth declined
    Declined --> Idle: Retry or cancel
    WaitingForCard --> Cancelled: User cancels
    Cancelled --> Idle
    Processing --> Error: Terminal error
    Error --> Idle: Retry
```

### Pre-Authorization

For table service and bar tabs, cards are pre-authorized:

1. Card authorized for the check amount (or a configured default)
2. Pre-auth state stored with transaction reference
3. Tip added/adjusted after authorization
4. Final capture at batch settlement

```typescript
interface PreAuthState {
  authorized_total: number;
  original_auth_amount: number;
  trx_reference_id: string;
  href_num: string | null;
  device_id: string | null;
  token?: string | null;
  expiration_date?: string | null;
}
```

### Pending Credit Card Recovery

If a credit card transaction is interrupted (app crash, power loss, network drop):

1. Pending transaction state is persisted to local storage via `pending-credit-card-payment.storage.ts`
2. On next app launch, a `PendingCreditCardRecoveryDialog` appears
3. The user can complete or void the interrupted transaction
4. This prevents orphaned authorizations

## Store-and-Forward (Offline Credit Cards)

When the terminal loses connectivity, Nuclear can still accept credit card payments via store-and-forward:

1. The EMV terminal processes the card locally (chip read)
2. Transaction details are encrypted and stored in `pending-offline-card-upload.storage.ts`
3. The `OfflineCardUploadSyncService` monitors connectivity
4. When online, stored transactions are uploaded to the processor automatically
5. Failed uploads retry with exponential backoff
6. Each upload result (approved/declined) is tracked and surfaced to the operator

:::warning
Store-and-forward transactions are not authorized in real-time. The merchant assumes risk that the charge may be declined when eventually processed. Risk policies should be configured by management.
:::

## Pending Tip Recovery

If a tip adjustment fails (network drop during `enterTips`, processor timeout):

1. The failed tip is recorded by `pending-tip-recovery.ts`
2. On next connectivity, the service retries the tip adjustment
3. If the transaction reference can't be found by the processor, the tip is flagged for manual review
4. All recovery attempts are logged for audit

## Pending Local Payment Recovery

For interrupted local payments (app crash, power loss during a non-CC payment):

1. Payment state is captured by `pending-local-payment-recovery.ts`
2. On restart, the recovery service checks for incomplete payments
3. Payments are either completed or voided based on their state

## Credit Card Surcharge / Non-Cash Fee

When enabled, a percentage surcharge is added to credit card transactions:

```
Surcharge Amount = Order Subtotal x Surcharge Percentage
Total Charged = Order Total + Surcharge Amount
```

The surcharge is:
- Calculated at checkout time
- Displayed to the customer before payment confirmation
- Recorded as a separate line on the receipt
- Configured via `CreditCardConfig` in settings

## Dual Pricing (Cash vs. Card)

With dual pricing enabled, every menu item has two price columns:

| Field | Description |
|-------|-------------|
| `price` | Cash price (lower) |
| `ccPrice` | Credit card price (higher) |

### How It Works

1. The order draft maintains **both price columns** for every item at all times
2. Tax is calculated independently for each column
3. At payment time, the correct column is selected based on payment method
4. If a split payment mixes cash and card, each portion uses the appropriate price

```typescript
// src/hooks/useOrderDraft.types.ts
interface DraftLineItem {
  price: number;                    // Cash price
  ccPrice: number;                  // Card price
  taxAmount?: number;               // Tax on cash price
  ccTaxAmount?: number;             // Tax on card price
  inclusiveTaxAmount?: number;      // Inclusive tax (cash)
  inclusiveCCTaxAmount?: number;    // Inclusive tax (card)
}
```

## Tip Management

### Tip Entry Methods

| Method | Implementation |
|--------|---------------|
| **EMV terminal** | Customer selects/enters tip on the device |
| **POS tip screen** | Server selects from suggested amounts on POS |
| **Post-transaction** | Server enters written tip later |
| **Auto-gratuity** | Calculated automatically for qualifying orders |

### Tip Guide

Nuclear supports a configurable tip guide showing suggested amounts:

```typescript
// GratuityType from useOrderDraft.types.ts
type GratuityType = 'auto_gratuity' | 'charity' | 'standard';
```

### Auto-Gratuity

Automatic gratuity is configured with thresholds:

- **By guest count** — Triggers when party size exceeds threshold
- **By check amount** — Triggers when check total exceeds threshold
- **Configurable percentage** — Set by management

Auto-gratuity is calculated in `useOrderDraft.gratuity.ts` and included in the order total.

### Charity Tips

Nuclear supports charity tip configurations where a designated portion of tips goes to a charitable cause:

- **Configuration** — Enabled via `enable_charity_tip` in restaurant settings
- **Data field** — `charity_tip_amount` stored on the payment record
- **Receipt display** — Charity tip amount shown as a separate line on customer receipts
- **Reporting** — Aggregated in the Daily Sales Report under total tips breakdown
- **Gratuity type** — Uses `GratuityType = 'charity'` in the order draft system

## Chip Reader Configuration

The EMV terminal assigned to a POS terminal is stored in `ChipReaderConfig`:

```typescript
interface ChipReaderConfig {
  device_type: string;        // 'PAX' | 'INGENICO'
  connection_type: string;    // 'NETWORK' | 'USB'
  ip_address?: string;
  port?: number;
  terminal_id?: string;
}
```

This config is synced from the server and stored in the Zustand store (`chipReaderConfig`).

## Split Payment Architecture

Split payments allow a single order to be paid with multiple transactions.

### Split by Seat

1. Each seat's items grouped into a separate sale/check
2. Each sale gets independent payment(s)
3. All sales must be paid to close the order

### Equal Split

1. Total divided by N (number of guests)
2. N separate sales created with equal amounts
3. Each paid independently with any method

### Custom Split

1. User assigns items or amounts to custom checks
2. Creates multiple sales with custom amounts
3. Each check pays with its own method

### Payment Data Model

```typescript
type StorePaymentRequest = {
  order_id: string;
  sale_id: string;                // Which split/check
  payment_type: 'CASH' | 'CREDIT_CARD' | 'GIFT_CARD' | string;
  amount: number;
  tip?: number;
  charity_tip_amount?: number;    // Portion of tip designated for charity
  non_cash_fee?: number;          // Credit card surcharge amount
  credit_card_payment?: CreditCardPayment;
  gift_card_payment?: GiftCardPayment;
  custom_payment_type_id?: string;
};
```

## Batch Settlement

Credit card transactions accumulate until the batch is settled:

```typescript
// services/batch/
BatchService.settleBatch();       // Close the current batch
BatchService.getBatchSummary();   // Get pending batch details
```

### Tip Closure Before Settlement

Open tips must be closed before settling:

```typescript
PaymentsService.updateTip(paymentId, tipAmount);  // Adjust single tip
PaymentsService.closeAllTips();                     // Close all open tips
```

After batch settlement, tip adjustments for that batch are no longer possible.

## Refunds and Voids

| Operation | Timing | Effect |
|-----------|--------|--------|
| **Void payment** | Before batch settlement | Reverses the transaction entirely |
| **Refund** | After batch settlement | Creates a new refund transaction |
| **Void pre-auth** | Before capture | Releases the hold on the card |

## Custom Payment Types

Restaurants can define custom payment types (e.g., house accounts, employee meals, comp cards) that appear as additional buttons on the payment screen. These are stored in the `payment_methods` DB table and synced to terminals.

## Next Steps

- **[Kitchen Printing](/developer/kitchen-printing)** — Technical details of print routing, ticket formatting, and the hold scheduler.
- **[Order Lifecycle](/developer/order-lifecycle)** — Understand the full order state machine and line item lifecycle.
