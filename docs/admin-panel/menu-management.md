---
sidebar_position: 2
title: "Menu Management"
description: "Configure menu profiles, categories, items, modifiers, hot items, sub-menus, and online menu visibility"
---

# Menu Management

The menu management section in the admin panel is where you build and organize everything your POS displays. Menus follow a hierarchy: **Profiles → Categories → Items → Modifiers**.

## Menu Hierarchy

```mermaid
graph TD
    A[Menu Profiles] --> B[Categories]
    B --> C[Menu Items]
    C --> D[Modifier Groups]
    D --> E[Modifier Items]
```

- **Profiles** control which categories are visible at different times of day
- **Categories** group related items together (e.g., Appetizers, Entrees, Drinks)
- **Items** are the individual products guests order
- **Modifier Groups** attach customization options to items (e.g., temperature, toppings)

## Menu Profiles

Menu profiles let you show different menus at different times. For example, a breakfast menu from 6–11 AM and a dinner menu from 4 PM–close.

| Field | Description |
|-------|-------------|
| **Profile name** | Display name (e.g., "Breakfast", "Dinner", "Happy Hour") |
| **Default profile** | The fallback profile when no scheduled profile is active |
| **Status** | Active or Inactive — inactive profiles never display on the POS |
| **Display order** | Drag to reorder profiles |

### Channel Assignments

Different profiles can be assigned to different order channels:

| Channel | Description |
|---------|-------------|
| **POS** | In-house point-of-sale terminals |
| **WEB** | Online ordering website |
| **MOBILE** | Mobile app ordering |

This means your online menu can show a different set of items than what's available in-house.

## Categories

Categories organize items into browsable groups on the POS menu panel.

| Field | Description |
|-------|-------------|
| **Display name** | The name shown on the POS (e.g., "Appetizers") |
| **Internal name** | Used for reporting and back-of-house reference |
| **Display order** | Controls the order categories appear on the POS |
| **Status** | Archive or restore categories as needed |

:::note
Categories are global across your tenant (all locations). Changes to a category's name or structure apply everywhere.
:::

## Menu Items

### Basic Settings

Each menu item has the following core fields:

| Field | Description |
|-------|-------------|
| **Display name** | The customer-facing name shown on the POS and receipts |
| **Internal name** | Kitchen/reporting name (e.g., "Burger - House" vs display "House Burger") |
| **Price** | The base price of the item |
| **Cost** | Your cost to produce the item (for reporting and margin analysis) |
| **Status** | **ACTIVE** (available), **INACTIVE** (hidden), or **86'd** (out of stock) |
| **Report category** | Assign to a reporting group for sales analytics |
| **Button color** | Customize the item's color on the POS menu grid |
| **Image** | Upload a photo of the item (max 5 MB) |

### Category & Modifier Assignments

- **Categories** — Assign the item to one or more categories. An item can appear in multiple categories.
- **Modifier groups** — Attach modifier groups that prompt staff to select options when adding the item to an order.
- **Tax configuration** — Override the default tax rules for this specific item if needed.

### Advanced Settings

| Setting | Description |
|---------|-------------|
| **Scheduled/alternate pricing** | Set different prices for specific time ranges (e.g., happy hour pricing). Configure time range, alternate price, and price type. |
| **Open price** | Allow staff to enter a custom price at the POS (for market-price items). May require manager authorization. |
| **Print priority** | Control the order this item appears on kitchen tickets |
| **Separate on kitchen ticket** | Print this item on its own ticket instead of grouped with the rest of the order |
| **Meal coursing** | Assign to a course (e.g., Course 1, Course 2) for timed kitchen preparation |
| **Print zone overrides** | Override the default print zone routing for this specific item |
| **Gift card item** | Flag this item as a gift card product for special handling at checkout |

## Modifier Groups

Modifier groups define the customization options available for menu items.

### Group Settings

| Field | Description |
|-------|-------------|
| **Group name** | Displayed as the modifier category heading (e.g., "Temperature", "Toppings") |
| **Required** | If enabled, staff must select at least one option before proceeding |
| **Min selections** | Minimum number of modifiers that must be selected |
| **Max selections** | Maximum number of modifiers that can be selected |

### Modifier Items

Each modifier group contains individual modifier options:

| Field | Description |
|-------|-------------|
| **Name** | The modifier option name (e.g., "Medium Rare", "Extra Cheese") |
| **Price** | Additional charge for this modifier (0 for no-cost options) |
| **Can select quantity** | Allow selecting the same modifier multiple times (e.g., "2x Extra Cheese") |

### Nested Modifiers

Modifier groups support **recursive/nested modifiers** — a modifier item can have its own sub-modifier group. This enables complex customization trees:

```
Pizza → Size (Small/Medium/Large)
      → Crust (Thin/Regular/Deep Dish)
      → Toppings (Pepperoni, Mushrooms, ...)
            → Each topping → Placement (Whole/Left/Right)
```

## Hot Items

Hot items are featured items that appear prominently on the POS for quick access.

| Setting | Description |
|---------|-------------|
| **Enable/disable** | Toggle hot items visibility on the POS |
| **Maximum items** | Up to 10 hot items can be configured |
| **Display order** | Drag to reorder hot items |

Select menu items to feature and arrange them in the desired order.

## Sub-Menus

Sub-menus create nested menu structures for complex item configurations:

- **Build-your-own** items (bowls, pizzas, sandwiches)
- **Combo meals** with selectable components
- **Sidebar items** — supplementary options attached to sub-menu choices

Sub-menus appear as drill-down options when an item is added to an order on the POS.

## Online Menu

The online menu controls what customers see when ordering through your website or mobile app.

- **Visibility toggle** — Show or hide individual items from the online menu independently of the POS menu
- **Online-only items** — Items can be available online but not on the POS, or vice versa
- **Descriptions and images** — Online items can have enhanced descriptions and photos for the customer-facing experience

## Copy Menu

Copy an entire menu configuration from one restaurant to another within your tenant.

### Select source restaurant

Choose the restaurant whose menu you want to copy from.

### Select target restaurant

Choose the restaurant to copy the menu to.

### Choose copy mode

- **Clear mode** — Erases the target restaurant's existing menu before copying
- **Merge mode** — Adds items from the source menu alongside the target's existing items

### Confirm and copy

Review the summary and confirm the copy operation.

:::warning
**Clear mode permanently deletes the target restaurant's entire menu** before copying. This action cannot be undone. Always verify you've selected the correct target restaurant.
:::

## Next Steps

- **[Restaurant Settings](/admin-panel/restaurant-settings)** — Configure print zones, tax rules, and other settings that affect menu items.
- **[Incentives & Loyalty](/admin-panel/incentives-and-loyalty)** — Create promotions and reward programs that reference your menu items.
