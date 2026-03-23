---
sidebar_position: 7
title: "Incentives & Loyalty"
description: "Create promotions, discount campaigns, and loyalty reward programs in the admin panel"
---

# Incentives & Loyalty

The incentives section of the admin panel lets you create promotional campaigns and configure loyalty reward programs to drive customer engagement and repeat business.

## Promotions

Promotions are configurable discount campaigns that can be applied automatically or via promo codes at the POS and online.

### Managing Promotions

Navigate to **Studio → Incentives → Promotions** to view, create, edit, or disable promotions.

- **Enable/disable** — Toggle individual promotions on or off without deleting them
- Disabled promotions are saved but cannot be applied at the POS or online

### Creating a Promotion

### Click Create Promotion

Open the promotion form from the promotions list.

### Enter basic info

Fill in the promotion name, optional promo code, and description.

### Select promotion type

Choose the type of promotion (see types below).

### Configure discount settings

Set the discount amount, targeting, and limits.

### Set duration and channels

Define when and where the promotion is active.

### Save

The promotion is created and can be enabled immediately or saved for later.

### Promotion Types

| Type | Description |
|------|-------------|
| **PERCENT_OFF** | A percentage discount off the order or specific items |
| **CASH_CREDIT** | A fixed dollar amount off the order |
| **FREE_DELIVERY** | Waives the delivery fee for online/delivery orders |
| **FREE_ITEM** | Makes a specific item free when conditions are met |
| **BOGO** | Buy One Get One — purchase qualifying items to receive other items free or discounted |

### Discount Configuration

| Setting | Description |
|---------|-------------|
| **Discount mode** | **Global** (applies to the entire order) or **Per-item** (applies to individual targeted items) |
| **Percent off** | The discount percentage (for PERCENT_OFF type) |
| **Fixed amount** | The dollar amount off (for CASH_CREDIT type) |
| **Minimum order** | The minimum order total required to activate the promotion |
| **Maximum discount cap** | The maximum dollar amount the discount can reach (prevents runaway discounts on large orders) |

### Duration

| Setting | Description |
|---------|-------------|
| **Indefinite** | The promotion has no end date — it runs until manually disabled |
| **Date range** | Set a specific start date/time and end date/time (timezone-aware) |

### Usage Limits

| Setting | Description |
|---------|-------------|
| **Total uses** | Maximum number of times this promotion can be used across all customers |
| **Per-user uses** | Maximum number of times a single customer can use this promotion |

### Channel Targeting

Select which order channels the promotion applies to:

| Channel | Description |
|---------|-------------|
| **WEB** | Online ordering website |
| **MOBILE** | Mobile app orders |
| **POS** | In-house point-of-sale orders |

### Item Targeting

| Targeting | Description |
|-----------|-------------|
| **Entire order** | The discount applies to the full order total |
| **Specific items** | Select individual menu items that the promotion applies to |

### BOGO Configuration

For Buy One Get One promotions:

| Setting | Description |
|---------|-------------|
| **Buy items** | The item(s) the customer must purchase |
| **Buy quantity** | How many they must buy to trigger the promotion |
| **Get items** | The item(s) the customer receives as the reward |
| **Get quantity** | How many reward items they receive |

### Scope

| Scope | Description |
|-------|-------------|
| **Restaurant level** | The promotion is specific to this restaurant location |
| **Tenant level** | The promotion applies across all restaurant locations in the tenant (admin-only) |

## Rewards / Loyalty Program

The rewards system lets you configure a points-based loyalty program for your customers.

### Tenant and Restaurant Level Settings

Loyalty programs can be configured at two levels:

- **Tenant level** — Global loyalty settings that apply across all locations
- **Restaurant level** — Location-specific overrides and customizations

### Reward Tiers

Reward tiers define the levels of your loyalty program and the benefits customers earn at each level.

#### Creating a Tier

### Navigate to Rewards

Go to **Studio → Incentives → Rewards**.

### Add a new tier

Click **Add Tier** and enter the tier name and properties.

### Configure tier properties

Set the points thresholds, multipliers, and benefits for this tier.

### Save

The tier is added to your loyalty program.

### Tier Item Assignment

Assign menu items to reward tiers to control which items can be earned as rewards:

- **Drag-and-drop** menu items into tier assignments
- Items can be assigned to multiple tiers with different point values
- Control which items are available as redemption options at each loyalty level

:::tip
Start with a simple two-tier program (e.g., "Bronze" and "Gold") and add tiers as your loyalty program matures. Too many tiers can confuse customers and complicate management.
:::

## Next Steps

- **[Reports](/admin-panel/reports)** — Track promotion usage and loyalty program performance in the reports section.
- **[Menu Management](/admin-panel/menu-management)** — Manage the menu items referenced by promotions and reward tiers.
