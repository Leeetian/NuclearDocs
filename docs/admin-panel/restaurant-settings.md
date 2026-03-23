---
sidebar_position: 4
title: "Restaurant Settings"
description: "Configure restaurant info, hours, taxes, printers, terminals, order entry, and system linecuts"
---

# Restaurant Settings

The settings section of the admin panel controls your restaurant's core configuration — everything from business hours and tax rules to printer routing and terminal management.

## Basic Information

Configure your restaurant's profile information:

| Field | Description |
|-------|-------------|
| **Restaurant name** | Your restaurant's display name |
| **Address** | Street address, city, state, and ZIP code |
| **Phone** | Primary contact number |
| **Email** | Contact email address |
| **Website** | Your restaurant's website URL |

## Operational Hours

Set your restaurant's operating hours, which display on your online ordering platforms and help manage order availability.

### Same Hours Daily

Enable the **Use same hours daily** toggle if your restaurant has consistent hours every day. When enabled, set one schedule that applies to all days of the week.

### Per-Day Schedules

When same-hours-daily is disabled, configure individual schedules for each day of the week. Each day can have:

- **Opening time**
- **Closing time**
- **Closed** — Mark a day as closed entirely

### Special Hours

Add special hours for holidays, events, or temporary schedule changes:

### Add special hours

Click **Add Special Hours** and select the date.

### Set the schedule

Enter the opening and closing times for that date, or mark it as closed.

### Save

Special hours override the regular schedule for that specific date.

## Business Day

The business day configuration determines when one reporting day ends and the next begins.

| Setting | Description |
|---------|-------------|
| **Start time** | When the business day begins (e.g., 6:00 AM) |
| **End time** | When the business day ends (e.g., 4:00 AM the next calendar day) |
| **Timezone** | The timezone used for all time-based calculations |

:::note
The business day affects all reporting. A late-night order at 1:00 AM is counted as part of the previous business day if the business day end time is set to 4:00 AM. This ensures your daily reports align with actual service periods.
:::

## Tax Configuration

Manage the tax rules applied to orders at your restaurant.

### Managing Tax Rules

| Field | Description |
|-------|-------------|
| **Name** | Tax rule name (e.g., "State Sales Tax", "City Tax") |
| **Rate (%)** | The tax percentage to apply |
| **Type** | **SALES_TAX**, **VAT**, or **ADDITIONAL_TAX** |
| **Display order** | The order taxes appear on receipts |

### Tax Assignment

After creating tax rules, assign them to menu items:

- **Default assignment** — New items automatically inherit the restaurant's default tax rules
- **Per-item override** — Override tax rules for specific items in the menu management section (e.g., tax-exempt alcohol, reduced rate for takeout)

### Navigate to Tax Info

Go to **Studio → Settings → Tax Info**.

### Add a tax rule

Click **Add Tax** and fill in the name, rate, and type.

### Set display order

Arrange tax rules in the order they should appear on receipts.

### Save

The tax rule is now available for assignment to menu items.

## Printer Settings

Configure kitchen ticket printing and customer receipt formatting.

### Print Zones

Print zones define logical printer groupings that control which printer receives which items:

| Zone | Typical Use |
|------|-------------|
| **KITCHEN** | Hot line, grill station, main kitchen |
| **BAR** | Bar area for drink orders |
| **EXPO** | Expediter station (receives all items) |
| **LABEL** | Label printer for to-go orders |

### Kitchen Ticket Configuration

Customize how kitchen tickets are formatted:

| Setting | Description |
|---------|-------------|
| **Print priority** | Order in which items appear on the ticket |
| **Sort by seat** | Group items by seat number on the ticket |
| **Consolidate items** | Combine duplicate items (e.g., "2x Burger" instead of listing twice) |
| **Void mode** | How voided items display on kitchen tickets |
| **Modifier color** | Highlight color for modifiers on the ticket |
| **Meal coursing** | Enable course-based grouping on tickets |
| **Spacing** | Line spacing between items |
| **Font sizes** | Configure text sizes for different ticket elements |

### Customer Receipt Configuration

Configure the format and content of customer-facing receipts printed at checkout.

## Terminal Management

View and manage the POS terminals connected to your restaurant.

| Field | Description |
|-------|-------------|
| **Terminal name** | Identifier for the terminal |
| **Status** | Connected, disconnected, or pending activation |
| **Activation code** | Code used during initial terminal setup |

:::tip
Terminals appear here after they've been registered through the POS setup wizard. Use this section to monitor which terminals are active and manage their configurations.
:::

## Order Entry

Configure default behaviors for order entry on the POS.

### Auto-Gratuity

Set up automatic gratuity for qualifying orders:

| Setting | Description |
|---------|-------------|
| **Guest threshold** | Auto-gratuity triggers when the party exceeds this guest count |
| **Price threshold** | Auto-gratuity triggers when the check exceeds this dollar amount |
| **Percentage** | The auto-gratuity percentage applied |

### Additional Order Entry Settings

| Setting | Description |
|---------|-------------|
| **Function buttons** | Configure shortcut buttons that appear on the POS order screen |
| **Hot items toggle** | Enable or disable the hot items section on the POS |

## Checkout Report Settings

Configure the format and content of the checkout report that employees generate at the end of their shift.

## System Linecuts

System linecuts define the standardized reasons available for voids, comps, and discounts on the POS.

| Linecut Type | Examples |
|-------------|---------|
| **Void reasons** | "Customer changed mind", "Wrong item sent", "Quality issue" |
| **Comp reasons** | "Manager comp", "Guest satisfaction", "Birthday" |
| **Discount reasons** | "Employee discount", "Senior discount", "Military discount" |

For each reason, you can configure:

| Setting | Description |
|---------|-------------|
| **Name** | The reason displayed on the POS |
| **Manager approval required** | Whether a manager PIN is needed to use this reason |

## Auto-Mailing Reports

Configure automatic email delivery of reports:

- Select which reports to send automatically
- Set the delivery schedule (daily, weekly)
- Add email recipients

## Online Order Settings

Configure settings specific to online and mobile ordering, including availability, delivery zones, and checkout options.

## Next Steps

- **[Payment Configuration](/admin-panel/payment-configuration)** — Set up payment processing, EMV devices, and batch settlement.
- **[Menu Management](/admin-panel/menu-management)** — Configure the menu items, categories, and modifiers served at your restaurant.
