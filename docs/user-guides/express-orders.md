---
title: "Express Orders"
description: "Counter-service mode for takeout, delivery, and quick orders"
sidebar_position: 3
---

# Express Orders

Express Mode is Nuclear's streamlined counter-service interface. Instead of managing a table grid, you work with a fast order queue — ideal for high-volume environments where speed is the priority.

## When to Use Express Mode

Express Mode is designed for:

- **Counter service** — Coffee shops, fast-casual, food trucks
- **Takeout orders** — Walk-in and phone-in pickup orders
- **Delivery orders** — Orders prepared for delivery drivers
- **Quick dine-in** — Counter-style dine-in where table assignments aren't needed
- **Online / mobile orders** — Orders received from digital channels

## Starting an Express Order

### Select the order type

Choose from your restaurant's configured order types. Common options include:

| Type | Typical Use |
|------|-------------|
| **Dine In** | Guest eating at the counter or communal area |
| **Carry Out** | Guest picking up food to go |
| **To Go** | Packaged for immediate takeaway |
| **Delivery** | Order going out for delivery |
| **Phone Order** | Order placed over the phone for future pickup |

Your restaurant configures which order types are available and can create custom types.

### Name the order

Enter a name or identifier (e.g., the customer's name, an order number, or "blue jacket"). This helps the kitchen and front counter identify whose order is whose.

### Set guest count (optional)

Defaults to 1 for counter service. Increase if the order is for multiple guests and you want seat-based itemization.

### Add items

Browse the menu and add items exactly like table service. Required modifiers, notes, and pricing work the same way.

### Send to kitchen

Tap **Send** to fire items to the kitchen. Kitchen tickets print with the order name and type prominently displayed.

## The Order Queue

The express order queue shows all active express orders in a scrollable list. Each entry displays:

| Field | Description |
|-------|-------------|
| **Order name** | The customer name or identifier you entered |
| **Order type** | Dine-in, takeout, delivery, etc. |
| **Status indicator** | Whether items have been sent to the kitchen |
| **Item count** | Total number of items on the order |
| **Time** | When the order was created |
| **Total** | Running order total |

Tap any order in the queue to reopen it for editing or to process payment.

## Scheduled Orders

Nuclear supports **scheduled orders** for future pickup or delivery:

1. When creating an express order, set a **scheduled time** (e.g., "pickup at 5:30 PM")
2. The order appears in the queue with a countdown timer
3. Kitchen tickets can be configured to auto-print at a set lead time before the scheduled pickup
4. Countdown timers help your team time preparation

:::tip
Scheduled orders are especially useful for phone-in orders and catering. Set the pickup time when taking the order, and Nuclear handles the timing for kitchen printing.
:::

## Quick Item Entry

Express mode uses the same menu system as table service, but the workflow is optimized for speed:

- **Grid layout** — Categories and items displayed in a tap-friendly grid
- **Single-tap add** — Tap an item to add it instantly
- **Smart modifiers** — Only required modifier dialogs appear; optional modifiers can be skipped
- **Search** — Use the search bar to find items by name across all categories

## Processing Payment

Express orders use the same payment flow as table orders. Common quick-service patterns:

### Quick Cash

1. Tap **Cash** on the payment screen
2. Tap a **quick amount button** ($1, $5, $10, $20, $50, $100)
3. Change is calculated and displayed instantly
4. Order closes automatically

### Exact Change

Tap **Exact** to match the order total precisely — no change calculation needed.

### Card Payment

1. Tap **Credit Card**
2. The EMV terminal prompts the customer
3. Transaction processes and the order closes

### One-Step Payment

For the fastest workflow, Nuclear can combine order creation and payment into a single flow — add items and immediately proceed to payment without a separate send step.

## Fast Bar Mode

For bar environments, Nuclear's **Fast Bar** tab provides an even faster workflow:

- **One-tap tab creation** — Open a new bar tab instantly
- **Card pre-authorization** — Swipe a credit card to hold on file
- **Quick payment buttons** — Prominent cash, card, and gift card buttons for instant payment
- **Tab management** — View all open tabs, add items, and close out

Fast Bar is ideal for high-volume bar service where guests are opening, running, and closing tabs rapidly.

## Tips for Speed

- Use **item search** to find frequently ordered items faster than browsing categories
- Set up **function buttons** for your most common items and actions
- Use **quick cash amounts** to minimize keypad entry
- Close completed orders promptly to keep the queue clean
- Consider **Fast Bar mode** for bar environments with heavy tab usage

## Next Steps

- **[Menu Navigation](/user-guides/menu-navigation)** — Learn about browsing categories, searching, and handling modifiers.
- **[Payments](/user-guides/payments)** — Process cash, card, gift card, and split payments.
