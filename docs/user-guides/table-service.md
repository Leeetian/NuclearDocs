---
title: "Table Service"
description: "Managing tables, opening orders, seat-based ordering, and serving guests"
sidebar_position: 2
---

# Table Service

Table View is the primary mode for full-service restaurants in Nuclear. It gives you a visual floor plan with real-time status for every table, making it easy to manage your section at a glance.

## Table Grid Layout

The table grid displays all tables in the currently selected dining room. Each table tile shows:

- **Table number** — The table identifier (e.g., "T1", "Bar 3")
- **Status color** — Visual indicator of the table's current state
- **Server name** — Who is currently assigned to the table
- **Guest count** — Number of guests seated
- **Timer** — Elapsed time since the order was opened

### Table Status Colors

| Color | Status | Description |
|-------|--------|-------------|
| **Empty / Available** | Open | Table is ready for seating |
| **Blue** | Occupied | Table has an active, open order |
| **Highlighted** | Yours | Tables assigned to you are visually emphasized |

### Switching Rooms

Use the **room tabs** along the top of the table grid to navigate between dining areas. Common configurations include:

- Main Dining
- Patio / Outdoor
- Bar Area
- Private Dining
- Banquet

Your restaurant's room setup is configured by management and syncs to all terminals.

## Opening an Order on a Table

### Select a table

Tap an available table tile on the grid.

### Set the guest count

Enter the number of guests being seated. This creates numbered seats for seat-based ordering and determines auto-gratuity eligibility for large parties.

### Begin ordering

The order entry screen opens immediately. The menu panel appears on one side and your cart/order on the other.

## Seat-Based Ordering

Nuclear supports **seat-based ordering**, where each item is assigned to a specific guest's seat number. This powers split-by-seat payment later.

### How Seats Work

- **Seat selector** — Before adding items, tap a seat number (1, 2, 3...) to assign subsequent items to that guest
- **"All" seat** — Select "All" to add items shared by the entire table (e.g., appetizers for the table)
- **Seat indicators** — Each line item in the cart shows which seat it belongs to
- **Flexible assignment** — You can change an item's seat after adding it

:::tip
Consistent seat numbering makes split-by-seat payment fast and accurate. Agree on a numbering convention with your team (e.g., clockwise from the door).
:::

## Adding Items to an Order

1. Browse **menu categories** on the menu panel (Appetizers, Entrees, Drinks, etc.)
2. **Tap an item** to add it to the current seat's order
3. If the item has **required modifiers**, a modifier dialog opens automatically
4. Adjust **quantity** using the +/- controls on the line item in the cart
5. Add **special instructions** by tapping the note icon on any line item

### Open Price Items

Some items don't have a fixed price (e.g., market-price fish, custom catering). When you tap an **open price item**:

1. Enter the price using the keypad
2. A manager authorization may be required (depending on your permissions)
3. The item is added at the custom price you entered

### Item Notes

Attach special instructions to any item for the kitchen:

1. Tap the **note icon** on a line item
2. Type the instruction (e.g., "no onions", "extra crispy", "allergy: shellfish")
3. Notes print on the kitchen ticket alongside the item

## Modifiers

Many items have modifier groups for customization:

| Type | Behavior |
|------|----------|
| **Required** | Must select at least one option before the item can be sent (e.g., steak temperature) |
| **Optional** | Additional customizations that can be skipped (e.g., add bacon) |
| **Priced** | Modifiers that add cost (shown as "+$2.00" next to the option) |
| **Nested / Sub-menus** | Complex modifier trees for build-your-own items |

The modifier dialog mode (Drilldown vs. Inline Expanded) can be set in your personal preferences.

## Sending to Kitchen

Tap the **Send** button to transmit all unsent items to the kitchen:

1. Items are sent to the server
2. Kitchen tickets print automatically on the correct printers based on print zone routing
3. Items in the cart change status to **"Sent"** — they can no longer be simply removed

:::warning
Once items are sent, removing them requires a **void** (with a reason and possibly manager approval). Double-check the order before sending.
:::

## Hold and Fire (Coursing)

The hold system gives you precise control over when items print in the kitchen — essential for proper meal coursing.

### Holding Items

1. Tap the **Hold** icon on a line item before sending
2. When you tap **Send**, held items go to the server but do **not** print kitchen tickets yet
3. Held items show a hold indicator in your cart

### Timed Holds

Set a delay to auto-fire items after a specified time:

1. Hold an item
2. Set a **delay** (e.g., 15 minutes)
3. The item automatically fires (prints) when the timer expires
4. A countdown shows the remaining hold time

### Firing Held Items

When the table is ready for the next course:

1. Select the held items in the cart
2. Tap **Fire**
3. Kitchen tickets print immediately for those items

:::tip
**Coursing workflow example**: Send appetizers immediately. Hold entrees for 15 minutes. Hold desserts until manually fired after the table finishes their main course.
:::

## Transfers

Nuclear supports three types of transfers to keep service flexible:

### Table Transfer

Move an order from one table to another:

1. Open the table's order
2. Tap **Transfer** → **Transfer Table**
3. Select the destination table
4. The entire order moves — all items, seat assignments, and notes are preserved

### Server Transfer

Reassign a table to a different server (e.g., shift change, section handoff):

1. Open the table's order
2. Tap **Transfer** → **Transfer Server**
3. Select the new server from the employee list
4. The table and its order are now owned by the new server

### Guest Transfer

Move individual guests (seats) from one order to another:

1. Open the source table's order
2. Tap **Transfer** → **Transfer Guest**
3. Select which seats to move
4. Choose the destination table/order
5. The selected seats and all their items transfer to the new order

:::tip
Guest transfers are useful when parties split up or merge mid-meal. All item assignments and modifiers follow the guest to their new check.
:::

## Merging Orders

Combine orders from two or more tables into one:

1. Select the orders you want to merge
2. Tap **Merge**
3. All items consolidate onto a single table/order

## Cloning Items

Quickly duplicate items already on the order:

- **Clone item** — Duplicate a single line item (with all its modifiers)
- **Clone items** — Duplicate multiple selected items at once

This is useful when multiple guests want the same dish.

## Guest Check

Print a **guest check** at any time — a snapshot of the current order showing all items, modifiers, subtotal, tax, and total. Useful for:

- Presenting the bill before payment
- Mid-meal check updates at the guest's request
- Pre-payment review

## Next Steps

- **[Menu Navigation](/user-guides/menu-navigation)** — Learn about browsing categories, searching items, and modifier options.
- **[Payments](/user-guides/payments)** — Process payments, split checks, and close out tables.
