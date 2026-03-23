---
title: "End of Day"
description: "Batch settlement, cash drawer management, daily reporting, and closing procedures"
sidebar_position: 8
---

# End of Day

At the end of each business day, there are several important procedures to complete: settling credit card batches, reconciling the cash drawer, reviewing reports, and closing out the day. Nuclear walks you through each step.

## End-of-Day Checklist

Before closing, ensure the following are complete:

1. All orders are closed (no open tables or active express orders)
2. All credit card tips have been entered
3. Cash drawer has been counted
4. Batch settlement has been run
5. Daily Sales Report has been reviewed

## Batch Settlement

Credit card transactions accumulate throughout the day in an open **batch**. At end of day, you settle the batch to finalize all charges and send them to the payment processor for funding.

### Settling the Batch

### Enter all tips

Before settling, make sure every credit card transaction has its tip entered. Go to the Payments tab and review any transactions with open/unadjusted tips.

### Close all tips

Use **Close All Tips** from the Management tab to finalize any remaining open tips. Transactions without an entered tip will settle at the original authorized amount (no tip).

### Open batch settlement

Go to the Management tab and tap **Close Day** or access batch settlement directly.

### Review the batch summary

Nuclear displays the batch total, transaction count, and a breakdown by card type.

### Confirm and settle

Tap **Settle Batch** to close the batch and send all transactions for processing.

:::warning
Once a batch is settled, tips can no longer be adjusted for transactions in that batch. **Always verify all tips are entered before settling.** If a signed receipt comes in after settlement, the tip adjustment cannot be processed for that batch.
:::

### Batch Summary Details

| Field | Description |
|-------|-------------|
| **Batch Total** | Sum of all credit card transactions including tips |
| **Transaction Count** | Number of card transactions in the batch |
| **Card Type Breakdown** | Totals by Visa, Mastercard, Amex, Discover |
| **Settlement Time** | Timestamp of when the batch was closed |

## Cash Drawer Management

### Assigning a Cash Drawer

At the start of the day (or shift), a cash drawer is assigned to an employee or terminal:

1. Go to Management → **Cash Drawer**
2. Select or create a drawer assignment
3. Enter the **starting cash amount** (the bank)

### Cash Flow Tracking

Nuclear automatically tracks cash flow events:

| Event | Description |
|-------|-------------|
| **Starting cash** | The opening bank amount |
| **Cash sales** | Cash received from customer payments |
| **Change given** | Cash returned to customers as change |
| **Paid In** | Cash added to the drawer (e.g., additional bank, petty cash return) |
| **Paid Out** | Cash removed from the drawer (e.g., vendor payment, tip payout, emergency purchase) |

### Paid In / Paid Out

To record cash movements that aren't customer payments:

1. Go to Management → **Paid In** or **Paid Out**
2. Enter the amount
3. Add a reason or note (e.g., "Vendor delivery payment", "Driver tip payout")
4. The transaction is recorded and the expected drawer total updates

### End-of-Day Cash Count

1. Count the physical cash in your drawer (bills and coins)
2. Go to Management → **Cash Drawer**
3. Compare your physical count to the **expected amount** shown in Nuclear
4. Record any discrepancy (over/short)

:::tip
Count your drawer at the end of every shift, not just end of day. This helps identify discrepancies early and narrows down when they occurred.
:::

## Daily Sales Report (DSR)

The Daily Sales Report provides a comprehensive summary of the day's business. Access it from the Management tab.

### Sales Summary

| Metric | Description |
|--------|-------------|
| **Gross Sales** | Total sales before adjustments |
| **Net Sales** | Sales minus voids, comps, and discounts |
| **Tax Collected** | Total tax amount |
| **Total Tips** | Sum of all tips received |
| **Non-Cash Fees** | Total credit card surcharges collected |

### Payment Breakdown

| Category | Description |
|----------|-------------|
| **Cash** | Total cash payments received |
| **Credit Card** | Total card charges (before tip) |
| **Gift Card** | Total gift card redemptions |
| **Custom Payments** | Totals for any custom payment types |
| **Voids** | Total voided amounts |
| **Refunds** | Total refunded amounts |
| **Comps** | Total comped amounts |
| **Discounts** | Total discount amounts |

### Category Breakdown

Sales broken down by menu category (e.g., Food sales, Beverage sales, Dessert sales).

### Employee Summary

Per-employee metrics: orders served, sales total, tips earned, voids/comps issued.

:::note
More detailed analytics and historical reporting are available in the Nuclear admin panel (web application). The POS provides quick-reference summaries for end-of-shift review.
:::

## Auto Batch Settlement

Nuclear can automatically settle the credit card batch at a scheduled time each day, so you never forget:

- **Configured by management** — Set the auto-settle time (e.g., 2:00 AM) in restaurant settings
- **Automatic tip close** — All open tips are finalized before the batch settles
- **Notification** — Terminals display a confirmation that the batch was auto-settled
- **Fallback** — If auto-settle fails (e.g., no connectivity), it retries and alerts management

:::tip
Even with auto-settle enabled, it's still best practice to manually enter all tips before the scheduled time. Any unentered tips will settle at the original authorized amount (no tip).
:::

:::note
Auto batch settlement schedule, auto-clockout, and zero-tip settings are configured in the admin panel's [Payment Configuration](/admin-panel/payment-configuration) section.
:::

## Offline End of Day

Nuclear's end-of-day procedures work fully offline:

- **Cash drawer count** — Works entirely locally, no server needed
- **Daily Sales Report** — Generates from locally cached order and payment data
- **Clock out** — Records clock-out time locally and syncs when connectivity returns
- **Batch settlement** — This is the only step that requires connectivity. If offline, the batch queues for settlement when the connection is restored.

## EOD Checklist

Management can enable a **required EOD checklist** that staff must complete before clocking out. When `require_eod_checklist` is enabled, the system prompts employees to confirm each closing task is done before allowing clock-out.

:::note
The EOD checklist requirement is configured in the admin panel's [Payment Configuration](/admin-panel/payment-configuration) (under auto settle batch) and [Restaurant Settings](/admin-panel/restaurant-settings).
:::

## Close Day Procedure

The **Close Day** function in the Management tab runs the full end-of-day sequence:

1. Checks for any remaining open orders
2. Prompts to close all tips
3. Runs batch settlement
4. Generates the daily summary report
5. Resets daily counters for the next business day

## Clocking Out

After completing end-of-day procedures:

1. Go to Management → **Clock Out**
2. Nuclear records your clock-out time
3. A **clock-out receipt** prints with your shift hours and tip summary
4. You're returned to the PIN login screen

## Best Practices

1. **Enter all tips promptly** — Don't let signed receipts pile up
2. **Count your cash drawer** at the end of every shift
3. **Settle the batch** at a consistent time each day (typically after the last customer)
4. **Review the Daily Sales Report** for anomalies or discrepancies
5. **Close open orders** before starting end-of-day — don't let orders carry over
6. **Record all paid-ins and paid-outs** with clear notes for accountability
7. **Clock out** after completing your closing duties

## Next Steps

- **[Getting Started](/user-guides/getting-started)** — Review the basics for your next shift.
- **[Payments](/user-guides/payments)** — Review payment processing details and split check options.
