---
title: "Menu Navigation"
description: "Browsing categories, searching items, modifiers, dual pricing, and 86'd items"
sidebar_position: 4
---

# Menu Navigation

The menu panel is your primary tool for building orders in Nuclear. It organizes your restaurant's full menu into browsable categories with support for modifiers, sub-menus, search, and real-time stock updates.

## Category Browsing

The menu is organized into **categories** set up by your restaurant (e.g., Appetizers, Entrees, Salads, Drinks, Desserts):

1. Categories appear as tabs or tiles on the menu panel
2. Tap a category to see all items within it
3. Each item shows its **name** and **price**
4. Tap an item to add it to the current order

### Menu Profiles

Your restaurant may use multiple **menu profiles** to control what's available at different times:

| Profile Example | When Active |
|----------------|-------------|
| **Breakfast Menu** | 6:00 AM – 11:00 AM |
| **Lunch Menu** | 11:00 AM – 4:00 PM |
| **Dinner Menu** | 4:00 PM – Close |
| **Happy Hour** | 4:00 PM – 6:00 PM |
| **Late Night** | 10:00 PM – Close |

The active profile determines which categories and items are visible. Profile switching is handled automatically by your restaurant's schedule or manually by a manager.

:::note
Menu profiles, categories, and items are configured by management in the admin panel's [Menu Management](/admin-panel/menu-management) section. Contact your manager if items are missing or miscategorized.
:::

## Item Search

Use the **search bar** at the top of the menu panel to find items quickly:

1. Tap the search icon or search field
2. Start typing the item name
3. Results filter in real-time as you type — matching across **all categories**
4. Tap an item from the results to add it to the order

:::tip
Search is the fastest way to add items when you already know what the guest wants. It's especially useful for large menus with many categories.
:::

## Modifier Selection

When you add an item that has modifier groups, a modifier dialog appears.

### Required vs. Optional Modifiers

| Type | Behavior | Example |
|------|----------|---------|
| **Required** | Must select at least one option before proceeding | Steak temperature (Rare, MR, Medium, MW, Well) |
| **Optional** | Can skip without selecting anything | Add-ons (Extra cheese, Bacon, Avocado) |

Required groups are marked with a required indicator. You cannot send the item until all required selections are made.

### Modifier Dialog Modes

Nuclear supports two modifier dialog layouts, configurable in your personal preferences:

| Mode | Best For | Description |
|------|----------|-------------|
| **Drilldown** | Items with many modifier groups | Shows one group at a time. Navigate through groups step-by-step. |
| **Inline Expanded** | Items with few modifier groups | Shows all groups at once in a scrollable view. |

### Priced Modifiers

Some modifiers carry an additional charge, shown next to the modifier name:

- **"Add Bacon +$2.00"** — Adds $2.00 to the item price
- **"Sub House Salad +$0.00"** — Substitution at no extra cost
- **"Upgrade to Premium Side +$3.50"** — Upgrade charge

Modifier prices are automatically included in the order total.

### Sub-Menus and Nested Options

Some items use **sub-menus** for complex customization:

- Build-your-own options (pizza toppings, bowl ingredients, custom sandwiches)
- **Sidebar items** — Supplementary options attached to a sub-menu choice
- Multi-level modifier trees for deeply customizable items

## Price Display

### Dual Pricing (Cash vs. Card)

If your restaurant uses **dual pricing**, every item displays two prices:

| Label | Description |
|-------|-------------|
| **Cash Price** | The price when the guest pays with cash |
| **Card Price** | The price when the guest pays with a credit card (typically slightly higher to account for processing fees) |

The correct price is automatically applied at checkout based on the payment method selected. Both prices are maintained throughout the order until payment.

### Non-Cash Fee / Credit Card Surcharge

As an alternative to dual pricing, your restaurant may apply a **non-cash fee** — a percentage added to the total when paying by credit card. The surcharge is:

- Calculated and displayed at checkout (not on individual items)
- Shown as a separate line on the receipt
- Only applied to credit card transactions

:::note
Your restaurant uses either dual pricing **or** a non-cash fee — not both. This is configured by management.
:::

## 86'd Items (Out of Stock)

Items that are currently unavailable are marked as **86'd**:

- 86'd items appear **dimmed or crossed out** in the menu
- Tapping an 86'd item shows a notification that it's out of stock
- 86'd status **syncs across all terminals** in real-time — when one terminal 86's an item, every terminal sees it immediately
- Management can mark items in or out of stock from the admin panel or directly on the POS

:::warning
When you log in, Nuclear may display a notification listing items that have been 86'd since your last shift. Review this list so you can proactively inform guests about unavailable items.
:::

## Function Buttons

Your restaurant may configure **function buttons** — shortcut buttons for frequently used items or actions. These appear prominently on the order entry screen for one-tap access.

## Item Notes

After adding an item, attach a **special instruction note** for the kitchen:

1. Tap the **note icon** on the line item in the cart
2. Type the instruction (e.g., "no onions", "extra sauce on side", "ALLERGY: dairy")
3. Notes print on the kitchen ticket alongside the item in a highlighted format

## Next Steps

- **[Table Service](/user-guides/table-service)** — Learn about seat-based ordering and the hold/fire workflow.
- **[Kitchen Printing](/user-guides/kitchen-printing)** — Understand how kitchen tickets are routed and printed.
