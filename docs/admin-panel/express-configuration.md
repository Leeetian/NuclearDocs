---
sidebar_position: 6
title: "Express Configuration"
description: "Configure express ordering settings, scheduled orders, and order types for counter service and online orders"
---

# Express Configuration

The express configuration section controls how counter-service, takeout, delivery, and online orders behave on the POS — including printing options, scheduled orders, and custom order types.

## General Settings

Configure global express ordering behavior:

| Setting | Description |
|---------|-------------|
| **Print customer info on kitchen ticket** | Include the customer's name and details on kitchen tickets for express orders |
| **Print customer info on guest check** | Include customer info on the printed guest check/receipt |
| **Print customer note** | Print any customer-provided notes on the kitchen ticket |
| **Ignore alternate pricing** | When enabled, express orders use standard pricing even during scheduled alternate pricing windows |
| **Allow seat selection** | Enable seat assignment for express orders (typically disabled for counter service) |

## Scheduled Orders

Allow customers to place orders for future pickup or delivery.

### Enabling Scheduled Orders

Toggle **Allow scheduled orders** to enable or disable the feature. When enabled, configure when kitchen tickets print:

| Print Trigger | Description |
|--------------|-------------|
| **IMMEDIATE** | Print the kitchen ticket as soon as the order is placed, regardless of scheduled time |
| **MINUTES_BEFORE** | Print the kitchen ticket a configured number of minutes before the scheduled pickup/delivery time |
| **SET_TIME** | Print all scheduled order tickets at a specific time of day |

### Timing Configuration

| Setting | When Visible | Description |
|---------|-------------|-------------|
| **Minutes before** | MINUTES_BEFORE mode | How many minutes before the scheduled time to print (e.g., 30 minutes) |
| **Print on time** | SET_TIME mode | The specific time of day to print all pending scheduled tickets |

:::tip
**MINUTES_BEFORE** is the most common configuration. Setting it to 20–30 minutes gives the kitchen enough lead time to prepare the order for the scheduled pickup time.
:::

## Order Types

Order types define the different kinds of express orders your restaurant accepts. Each order type has its own behavior, printing rules, and required customer information.

### Creating an Order Type

### Navigate to Order Types

Go to **Admin → Express → Order Types**.

### Add a new order type

Click **Add Order Type** and configure the fields below.

### Configure behavior

Set the printing, customer info, and checkout options for this order type.

### Save

The new order type appears on the POS express screen.

### Order Type Fields

| Field | Description |
|-------|-------------|
| **Name** | Display name on the POS (e.g., "Delivery", "Takeout") |
| **Kitchen ticket header** | Custom header text printed on kitchen tickets for this order type |
| **Type detail** | The underlying type: **DELIVERY**, **CARRYOUT**, **CALL_IN**, **TO_GO**, or **QUICK** |

### Order Type Options

| Option | Description |
|--------|-------------|
| **Require phone** | Customer must provide a phone number |
| **Require address** | Customer must provide a delivery address (typically for delivery orders) |
| **Require name** | Customer must provide their name |
| **Auto print receipt** | Automatically print a receipt when the order is completed |
| **Track history** | Track order history for this customer |
| **Use customer name** | Display the customer's name on the order instead of an order number |
| **Immediate checkout** | Skip the cart review and go straight to payment after adding items |

### Printer Overrides

Each order type can override the default printer routing:

- Assign specific printers for kitchen tickets
- Route to different print zones than the default configuration
- **Skip kitchen ticket** — Disable kitchen ticket printing entirely for this order type

## Next Steps

- **[Menu Management](/admin-panel/menu-management)** — Configure the menu items available for express orders.
- **[Payment Configuration](/admin-panel/payment-configuration)** — Set up payment methods for express order checkout.
