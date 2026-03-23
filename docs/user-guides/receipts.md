---
title: "Receipts"
description: "Guest checks, customer receipts, clock-out receipts, and reprint options"
sidebar_position: 7
---

# Receipts

Nuclear generates several types of printed documents throughout a shift. This guide covers guest checks, payment receipts, and other printouts you'll encounter.

## Guest Checks

A guest check is a **pre-payment summary** of the current order — the bill you present to the guest before they pay.

### What's on a Guest Check

| Section | Details |
|---------|---------|
| **Header** | Restaurant name, address, and phone number |
| **Order info** | Table number or order name, server name, date and time |
| **Items** | All items with modifiers and notes, grouped by seat if applicable |
| **Subtotal** | Total before tax |
| **Tax** | Tax breakdown by tax type |
| **Total** | Amount due |
| **Auto-gratuity** | If applicable, the auto-gratuity amount and percentage |

### Printing a Guest Check

1. Open the order
2. Tap **Print Check** or the print icon
3. The check prints on the receipt printer assigned to your terminal

:::tip
You can print a guest check at any time during the meal — it's a snapshot of the current order. Print one early if a guest asks "how much is it so far?" and print the final one when they're ready to pay.
:::

### Split Guest Checks

If the check has been split (by seat, equal split, or custom):

- Each split portion prints as a **separate guest check**
- Each check shows only the items and charges belonging to that portion
- The total on each check reflects only that portion's items, tax, and any applicable auto-gratuity

## Customer Receipts

A customer receipt is generated **after payment** is processed.

### What's on a Customer Receipt

Everything from the guest check, plus:

| Section | Details |
|---------|---------|
| **Payment method** | Cash, Visa, Mastercard, Amex, Discover, Gift Card, etc. |
| **Amount paid** | The payment amount |
| **Change due** | For cash payments |
| **Tip line** | For credit card payments — space for the customer to write a tip |
| **Signature line** | For credit card payments requiring a signature |
| **Transaction reference** | Credit card authorization/reference number |
| **Non-cash fee** | If applicable, the surcharge amount shown separately |

### Automatic Receipt Printing

Receipts print automatically when:

- A **cash payment** is completed
- A **credit card transaction** is approved
- A **gift card payment** is applied
- A **tab is closed** out

Your restaurant can configure whether receipts print automatically or on demand.

## Clock-Out Receipt

When you clock out from the Management tab, Nuclear prints a **clock-out receipt** summarizing your shift:

| Section | Details |
|---------|---------|
| **Clock-in time** | When you started your shift |
| **Clock-out time** | When you ended your shift |
| **Total hours** | Shift duration |
| **Tips received** | Summary of tips earned during the shift |

## Reprint Options

Need another copy of any receipt? You can reprint at any time:

1. Find the order (open orders in the queue, or closed orders in history)
2. Tap the **Reprint** option
3. Choose what to reprint:
   - **Guest check** — Reprints the pre-payment bill
   - **Customer receipt** — Reprints the post-payment receipt

:::note
Reprinted documents are marked as **"REPRINT"** to distinguish them from the original print.
:::

## Customer-Facing Display

If your terminal has a **customer-facing display** (a secondary screen facing the customer):

- The order summary updates in real-time as items are added
- The running total is always visible to the customer
- During payment, the display shows the transaction progress
- After payment, it shows the result (approved/change due) before returning to a welcome screen

## Receipt Printer Setup

Receipts print on the thermal receipt printer assigned to your terminal. This is typically a different printer than the kitchen ticket printers, positioned at the register or service station.

If receipts aren't printing:

1. Check that the receipt printer is powered on and connected
2. Verify the printer is assigned to your terminal in the admin settings
3. Try printing a test receipt from POS Settings in the Management tab

## Next Steps

- **[End of Day](/user-guides/end-of-day)** — Learn about batch settlement, cash drawer management, and daily reporting.
- **[Payments](/user-guides/payments)** — Review payment processing details and split check options.
