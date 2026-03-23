---
sidebar_position: 5
title: "Payment Configuration"
description: "Configure payment processing programs, credit card devices, auto batch settlement, and custom payment methods"
---

# Payment Configuration

The payment configuration section of the admin panel controls how your restaurant processes payments — from credit card processing programs to EMV device setup, automatic batch settlement, and custom payment types.

## Processing Program

The processing program determines how credit card processing fees are handled at your restaurant.

### Program Types

| Type | Description |
|------|-------------|
| **NONE** | No fee program — standard credit card processing with no surcharge to the customer |
| **NON_CASH_FEE** | A percentage surcharge is added to credit card transactions to offset processing costs |
| **DUAL_PRICE** | Items display two prices — a lower cash price and a higher card price |

### Program Settings

| Field | Description |
|-------|-------------|
| **Fee rate (%)** | The percentage charged to the customer on credit card transactions (for NON_CASH_FEE) or the price differential (for DUAL_PRICE) |
| **Actual processing fee (%)** | Your actual credit card processing fee from your payment processor — used for reporting and margin calculations |

:::warning
Changing the processing program type affects how every transaction is calculated at the POS. **Consult your sales agent** before modifying these settings to ensure compliance with card brand rules and local regulations.
:::

## Credit Card Devices (EMV)

Configure the EMV terminals connected to your POS for processing credit card transactions.

### Adding a Device

### Navigate to Credit Card Devices

Go to **Admin → Payments → Credit Card Devices**.

### Add a new device

Click **Add Device** to open the device configuration form.

### Enter device details

Fill in the device configuration fields (see table below).

### Save and test

Save the device and verify connectivity from the POS terminal.

### Device Configuration Fields

| Field | Description |
|-------|-------------|
| **Device name** | A friendly name for this terminal (e.g., "Register 1 PAX", "Bar Terminal") |
| **IP address** | The device's network IP address |
| **Port** | Communication port number |
| **Timeout** | How long to wait for a response before timing out (in seconds) |
| **Retry times** | Number of retry attempts on communication failure |
| **EPI ID** | Electronic Payment Interface identifier |
| **Provider** | The device manufacturer: **POSLINK** (PAX), **INGENICO**, **DEJAVOO**, or **PAX** |

## Auto Settle Batch

Configure automatic daily batch settlement so credit card transactions are settled without manual intervention.

### Batch Settlement Settings

| Setting | Description |
|---------|-------------|
| **Enable/disable** | Toggle automatic batch settlement on or off |
| **Batch time** | The time of day to auto-settle (timezone-aware, selectable in 30-minute intervals) |
| **Auto close business day** | Automatically close the business day when the batch settles |
| **Auto void open orders** | Automatically void any remaining open orders at settlement time |
| **Auto clock out employees** | Automatically clock out any employees still clocked in |
| **Auto enter zero tip** | For transactions with no tip entered, automatically enter $0.00 tip before settling |
| **Require EOD checklist** | Require employees to complete the end-of-day checklist before clock-out |
| **Email notification list** | Email addresses that receive batch settlement confirmation |

:::warning
When **auto enter zero tip** is enabled, any credit card transaction without a manually entered tip will settle with no tip. Make sure all tips are entered before the scheduled batch time to avoid lost gratuity.
:::

:::tip
A common configuration is to set the batch time to 2:00 AM or 3:00 AM — well after the last service but before the next business day begins. This gives staff time to enter all tips after close.
:::

## Custom Payment Methods

Create additional payment methods beyond the built-in options (Cash, Credit Card, Gift Card).

### Creating a Custom Payment Method

| Field | Description |
|-------|-------------|
| **Name** | Display name on the POS (e.g., "House Account", "Employee Meal", "Uber Eats") |
| **Payment type** | The underlying type: **Cash**, **Credit Card**, **Gift Card**, **Check**, **House Account**, or **Third Party** |
| **Open cash drawer** | Whether the cash drawer opens when this payment method is used |
| **Accepts tips** | Whether tips can be added to transactions using this method |
| **Require manager approval** | Whether a manager PIN is needed to use this payment method |
| **Calculate for cash due** | Whether this payment type counts toward the cash due amount in the cash drawer reconciliation |

Custom payment methods appear as additional buttons on the POS payment screen alongside the standard options.

## Next Steps

- **[Express Configuration](/admin-panel/express-configuration)** — Configure express ordering, order types, and scheduled orders.
- **[Restaurant Settings](/admin-panel/restaurant-settings)** — Configure auto-gratuity thresholds and other order entry settings.
