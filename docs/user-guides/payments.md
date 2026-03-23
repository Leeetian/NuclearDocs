---
title: "Payments"
description: "Cash, credit card, gift card, tabs, split payments, tips, voids, and refunds"
sidebar_position: 5
---

# Payments

Nuclear supports multiple payment methods, flexible splitting options, and robust tip management. This guide covers everything from quick cash transactions to complex split checks.

## Opening the Payment Screen

To process payment on an order:

1. Open the order (from a table, the express queue, or a bar tab)
2. Tap **Pay** or **Checkout**
3. The payment screen displays the order total and available payment options

## Cash Payments

### Select Cash

Tap **Cash** as the payment method.

### Enter amount received

Choose one of three methods:
- **Quick amounts** — Tap a preset button ($1, $5, $10, $20, $50, $100)
- **Exact change** — Tap "Exact" to match the order total precisely
- **Custom amount** — Enter a specific amount using the keypad

### Confirm and make change

Nuclear calculates and displays the change due. Hand the customer their change — the order closes automatically.

:::tip
Quick cash buttons are the fastest path. For a $14.50 order, tapping "$20" instantly shows $5.50 change due and closes the order.
:::

## Credit Card Payments

Credit card payments process through the connected EMV terminal (PAX or Ingenico device).

### Select Credit Card

Tap **Credit Card** as the payment method.

### Customer presents card

The EMV terminal prompts the customer to **insert** (chip), **tap** (contactless), or **swipe** (magstripe) their card.

### Transaction processing

The terminal communicates with the payment processor. The customer should not remove their card until the terminal confirms.

### Tip entry

Depending on your configuration, the customer may:
- Add a tip on the EMV terminal screen
- See a tip selection screen on the POS
- Write a tip on the printed receipt (entered by staff later)

### Confirmation

Once approved, the payment is recorded and the order closes.

### Pre-Authorization (Tabs)

For table service and bar tabs, Nuclear can **pre-authorize** the card:

1. The card is authorized for the estimated check amount
2. The guest's card details are securely held
3. Tips can be added or adjusted before final settlement
4. The final charge (including tip) is captured at batch settlement

:::note
The processing program type (non-cash fee vs. dual pricing) is configured in the admin panel's [Payment Configuration](/admin-panel/payment-configuration) section.
:::

### Credit Card Surcharge / Non-Cash Fee

If your restaurant applies a **non-cash fee**, the surcharge is:

- Calculated as a percentage of the subtotal
- Displayed to the customer before they confirm payment
- Listed as a separate line on the receipt

### Store-and-Forward (Offline Credit Cards)

When the internet is down, Nuclear can still accept credit card payments:

1. The card is swiped, dipped, or tapped on the EMV terminal
2. The transaction is stored securely on the local device
3. When connectivity returns, stored transactions are automatically forwarded to the processor
4. Failed forwards are retried with exponential backoff

:::warning
Store-and-forward transactions carry risk since the card cannot be authorized in real-time. The transaction may be declined when it's eventually processed. Your restaurant's policy determines when to accept offline card payments.
:::

### Dual Pricing

With **dual pricing** enabled, items have separate cash and card prices:

- **Cash payment** — Lower (cash) prices are applied
- **Card payment** — Higher (card) prices are applied
- The switch happens automatically at checkout based on payment method

## Gift Card Payments

### Select Gift Card

Tap **Gift Card** as the payment method.

### Enter the gift card number

Swipe the gift card on the terminal or manually enter the card number.

### Apply balance

Nuclear checks the card balance and applies it to the order. If the balance doesn't cover the full amount, the remainder can be paid with another method (split payment).

### Gift Card Management

From the Management tab, staff with the appropriate permissions can:

- **Sell new gift cards** — Activate and load a balance onto a new card
- **Reload gift cards** — Add funds to an existing card
- **Check balances** — Look up the remaining balance on any card

## Loyalty Payments

If your restaurant has a loyalty program configured, customers can redeem loyalty points as payment:

1. Tap **Loyalty** on the payment screen
2. Look up the customer by phone number or loyalty card
3. The available points balance is displayed
4. Apply points to cover part or all of the order
5. Any remaining balance can be paid with another method

Loyalty point earnings are tracked automatically on qualifying transactions.

## Custom Payment Types

Your restaurant may have additional payment types configured beyond the standard options (e.g., house accounts, employee meals, comp cards). These appear as extra buttons on the payment screen.

:::note
Custom payment methods are created and configured in the admin panel's [Payment Configuration](/admin-panel/payment-configuration) section.
:::

## Tabs (Bar Service)

Tabs keep an order open with a card on file:

### Open a tab

Start a new order and pre-authorize a credit card. The card is held securely.

### Add items throughout the visit

Items can be added to the tab from any terminal — the tab stays open and running.

### Close the tab

When the guest is ready to leave, close the tab. The pre-authorized card is charged for the final total (including any tip).

In **Fast Bar mode**, tab creation is a one-tap operation with the card swipe happening simultaneously.

## Split Payments

Nuclear provides three ways to split a check:

### Split by Seat

Divide the bill based on what each guest ordered:

1. Tap **Split** on the payment screen
2. Select **Split by Seat**
3. Each seat generates its own check based on items assigned to that seat
4. Process payment for each seat independently — each can use a different payment method

### Equal Split

Divide the total evenly among a specified number of guests:

1. Tap **Split** → **Equal Split**
2. Enter the number of ways to split
3. Each portion shows an equal share of the total
4. Process each split with any payment method

### Custom Split

Create custom splits with specific amounts or item assignments:

1. Tap **Split** → **Custom Split**
2. Assign specific dollar amounts or individual items to each check
3. Each custom check can be paid with a different method

:::note
Each split portion can be paid with a different payment method — one guest pays cash, another uses a credit card, another uses a gift card. Nuclear handles it all.
:::

## Tips and Gratuity

### Adding Tips

Tips can be captured in several ways:

| Method | How It Works |
|--------|-------------|
| **On the EMV terminal** | Customer selects or enters a tip during the card transaction |
| **Tip guide on POS** | Server selects from suggested tip percentages on the POS screen |
| **Post-transaction** | Server enters the written tip from the signed receipt |
| **Auto-gratuity** | Automatically added for qualifying parties |

### Tip Guide

Nuclear can display a **tip guide** showing suggested tip amounts as both percentages and dollar amounts (e.g., 18% = $9.00, 20% = $10.00, 22% = $11.00). This can appear on the EMV terminal or the POS screen.

### Auto-Gratuity

Your restaurant can configure automatic gratuity for large parties:

- **By guest count** — Auto-gratuity triggers when the party exceeds a threshold (e.g., 6+ guests)
- **By check amount** — Auto-gratuity triggers when the check exceeds a dollar threshold
- **Configurable percentage** — The auto-gratuity percentage is set by management

Auto-gratuity appears as a separate line on the check and is included in the total before payment.

:::note
Auto-gratuity thresholds and percentage are configured in the admin panel's [Restaurant Settings](/admin-panel/restaurant-settings) under Order Entry.
:::

### Tip Adjustment

Tips on credit card transactions can be adjusted until the batch is settled:

1. Find the payment in the Payments tab
2. Tap **Adjust Tip**
3. Enter the correct tip amount
4. The adjustment is saved and included in the next batch settlement

### Charity Tips

Nuclear supports **charity tip** configurations where a portion of the tip can be designated for a charitable cause:

- Management enables charity tips in the restaurant configuration
- When enabled, a charity tip option appears during the tip entry flow
- The customer can allocate a portion of their tip to the configured charity
- Charity tip amounts appear as a separate line on receipts
- Charity totals are tracked in the Daily Sales Report for accounting and disbursement

## Voids, Comps, and Discounts

### Voiding an Item

Remove a sent item from the order:

1. Select the item in the cart
2. Tap **Void**
3. Select a void reason from the predefined list (e.g., "Customer changed mind", "Wrong item sent")
4. Enter manager authorization if required
5. The item is removed from the order total

### Comping an Item

Make an item complimentary:

1. Select the item
2. Tap **Comp**
3. Select a comp reason (e.g., "Manager comp", "Guest satisfaction")
4. The item stays on the order for audit purposes but at zero cost

### Discounts

Apply a discount to individual items or the entire check:

1. Select the item (or the full order)
2. Tap **Discount**
3. Choose a predefined discount with its amount or percentage
4. The discount is applied and reflected in the total

:::warning
Voids, comps, and discounts may require **manager authorization** depending on your restaurant's permission settings. A manager will need to enter their PIN to approve the action.
:::

### Tax Removal

In certain situations, tax can be removed from individual items (e.g., tax-exempt purchases). This action typically requires manager authorization and is tracked in the audit trail.

## Refunds

To refund a completed payment:

1. Find the payment in the Payments tab or order history
2. Select **Refund**
3. The refund processes through the original payment method
4. For credit cards, a void is issued if the batch hasn't settled; otherwise, a refund transaction is created

## Next Steps

- **[Receipts](/user-guides/receipts)** — Print guest checks and customer receipts.
- **[End of Day](/user-guides/end-of-day)** — Batch settlement, cash drawer reconciliation, and daily reporting.
