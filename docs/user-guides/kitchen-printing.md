---
title: "Kitchen Printing"
description: "How kitchen tickets work, print zone routing, hold and fire, and reprinting"
sidebar_position: 6
---

# Kitchen Printing

Nuclear automatically routes kitchen tickets to the correct printers when items are sent. This guide explains how printing works, how to use the hold and fire system for coursing, and how to handle reprints.

## How Kitchen Tickets Work

When you tap **Send** on an order, Nuclear:

1. Identifies which items need to be printed (newly sent items only)
2. Routes each item to the correct printer based on **print zone** assignments
3. Formats the ticket with all relevant details
4. Sends ESC/POS commands to the thermal printer(s)

### What Prints on a Kitchen Ticket

Each kitchen ticket includes:

| Field | Description |
|-------|-------------|
| **Order identifier** | Table number, order name, or tab name |
| **Server name** | Who entered the order |
| **Seat / guest** | Which seat the items belong to |
| **Items and modifiers** | What to prepare, including all modifier selections |
| **Special instructions** | Any item-level notes (highlighted for visibility) |
| **Timestamp** | When the order was sent |
| **Order type** | For express orders: Dine-in, Takeout, Delivery, etc. |

## Print Zones and Routing

Your restaurant's kitchen printers are organized into **print zones** — logical groupings that determine which printer receives which items.

### Common Print Zone Configurations

| Zone | Printer Location | Items Routed |
|------|-----------------|--------------|
| **Hot Kitchen** | Hot line / grill station | Entrees, grilled items, fried items |
| **Cold Kitchen** | Cold prep station | Salads, desserts, cold appetizers |
| **Bar** | Bar area | Cocktails, wine, beer, non-alcoholic drinks |
| **Expo** | Expediter station | All items (for coordinating plating and delivery) |
| **Pizza** | Pizza station | Pizza and flatbread items |

Each menu item is assigned to one or more print zones by management. When an item is sent, it prints **only** on printers mapped to the matching zone(s) for this terminal.

:::note
Print zone routing is configured by your manager in the [admin panel's Restaurant Settings](/admin-panel/restaurant-settings). If items are printing to the wrong printer, contact your manager to check the print zone assignments.
:::

## Hold and Fire Workflow

The hold system gives you precise control over when items print in the kitchen. This is essential for **coursing** — ensuring appetizers, entrees, and desserts are prepared at the right time.

### Holding Items

1. Before sending, tap the **Hold** icon on individual line items
2. Held items are marked with a visible hold indicator in the cart
3. When you tap **Send**, held items are transmitted to the server but are **not** printed on kitchen tickets

### Timed Holds

Set an automatic delay for held items:

1. Hold an item
2. Set a **delay duration** (e.g., 10 minutes, 15 minutes, 20 minutes)
3. A countdown timer appears on the held item
4. When the timer expires, the item **automatically fires** and prints in the kitchen

### Firing Held Items Manually

Override the timer and fire items immediately:

1. Open the order
2. Select the held items you want to fire
3. Tap **Fire**
4. Kitchen tickets print immediately for those items

:::tip
**Example coursing workflow:**
- **Course 1**: Send appetizers immediately (no hold)
- **Course 2**: Hold entrees for 15 minutes (or fire manually when appetizers are cleared)
- **Course 3**: Hold desserts indefinitely — fire manually when the table requests them
:::

### Cross-Terminal Coordination

When multiple terminals are running, Nuclear ensures held items are only printed once:

- A **claim system** prevents duplicate printing — only one terminal prints each held item
- If a terminal goes offline after claiming an item, the claim expires after 120 seconds and another terminal picks it up
- This coordination happens automatically in the background

## Reprinting Tickets

If a kitchen ticket is lost, damaged, or needs to be resent:

1. Open the order
2. Access the **Reprint** option
3. Select which items to reprint
4. Fresh tickets print to the original print zone printers
5. Reprinted tickets are marked as "REPRINT" to distinguish them from originals

## Printer Types

Nuclear supports **ESC/POS thermal printers** connected via:

| Connection | Description |
|-----------|-------------|
| **Network (TCP)** | Printers connected to your local network via Ethernet or Wi-Fi |
| **USB** | Printers connected directly to the terminal via USB cable |

:::note
Kitchen printing works **offline**. Nuclear communicates directly with printers on your local network — no internet connection required. As long as the printer and terminal are on the same network, tickets will print.
:::

## Troubleshooting

| Issue | Likely Cause | Solution |
|-------|-------------|----------|
| Items not printing | Printer offline or disconnected | Check printer power and network cable |
| Wrong printer | Print zone misconfiguration | Ask your manager to check print zone assignments |
| Duplicate tickets | Rare timing edge case | Nuclear's claim system auto-resolves this; report if persistent |
| Held items firing early | Timed hold expired | Expected behavior — use a longer hold duration or hold without a timer |
| Tickets printing on wrong terminal's printers | Terminal printer assignment mismatch | Manager needs to check terminal-to-printer mapping |

## Next Steps

- **[Receipts](/user-guides/receipts)** — Learn about guest checks and customer receipts.
- **[Table Service](/user-guides/table-service)** — Review the hold and fire workflow within table orders.
