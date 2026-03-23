---
title: "Getting Started"
description: "Terminal setup, PIN login, and your first shift with Nuclear POS"
sidebar_position: 1
---

# Getting Started

This guide walks you through everything you need to know for your first shift with Nuclear — from powering on the terminal to taking your first order.

## Initial Setup

When Nuclear launches for the first time on a new device, a one-time setup wizard walks you through connecting this terminal to your restaurant.

### Step 1: Restaurant Connection

Enter your **Restaurant ID** (provided by your manager or system administrator). This links the terminal to your restaurant's account and downloads your restaurant's configuration — menu, floor plan, printers, and settings.

### Step 2: Terminal Registration

Register the device as an authorized terminal using a **Terminal Activation Code** from your manager. Once registered, the terminal receives a unique identity, a secure authentication token, and connects to the server.

:::note
Terminal registration only happens once per device. After initial setup, Nuclear goes straight to the PIN login screen on every launch.
:::

### Step 3: Initial Sync

Nuclear downloads your full restaurant configuration: menu items, floor plan, employee data, printer settings, and more. This data is encrypted and stored locally so the terminal works even without internet.

:::tip
Restaurant configuration — menu, floor plan, printers, employees, and terminals — is managed in the [admin panel](/admin-panel/overview). Changes made there sync automatically to all POS terminals.
:::

## Logging In

### PIN Login

Every shift starts at the PIN login screen:

### Enter your PIN

Use the on-screen keypad to enter your employee PIN (typically 4 digits). Your manager assigns your PIN when creating your employee profile.

### Select your role

If your account has multiple roles (e.g., Server, Bartender, Manager), choose which role you're clocking in as. Each role has different permissions that control what features you can access.

### Clock in

Nuclear automatically clocks you in when you log in. If you're already clocked in from another terminal, you'll go straight to the POS screen without a second clock-in.

### Card Swipe Login

Some terminals may be configured for **card swipe login** — swipe your employee card on the EMV terminal instead of typing a PIN.

:::warning
If you see an "Access Not Configured" message, your account doesn't have front-of-house POS access. Contact your manager to assign the appropriate role and permissions.
:::

## The Main POS Screen

After logging in, you'll see the main POS interface. Nuclear has **six primary tabs**, though you may only see the ones your role has access to:

### Table View

The default view for full-service restaurants. Displays a visual floor plan with color-coded table tiles showing real-time status.

- **Room tabs** at the top let you switch between dining areas (main floor, patio, bar, private dining)
- **Table tiles** show table number, server name, guest count, and time open
- Tap any table to open or view its order

### Fast Bar

Purpose-built for bar service with speed as the priority.

- **One-tap tab creation** — Start a new bar tab instantly
- **Pre-authorized cards** — Swipe and hold a card to open a tab
- **Quick payment buttons** — Cash, card, and gift card shortcuts right on the screen
- Designed for high-volume environments where every second counts

### Express

Streamlined counter-service mode for quick orders.

- **Order type selection** — Dine-in, takeout, delivery, phone order, and custom types
- **Named orders** — Attach a customer name to each order
- **Order queue** — View and manage all active express orders at a glance

### Orders

A consolidated list of all open orders across all service modes. Useful for managers monitoring the floor.

### Payments

View recent payment activity, adjust tips on credit card transactions, and manage open tabs.

### Management

Access administrative functions (availability depends on your role permissions):

| Function | Description |
|----------|-------------|
| **Checkout** | View checkout reports and sales summaries |
| **Cash Drawer** | Manage cash drawer assignment and counts |
| **Paid In / Paid Out** | Record cash added to or removed from the drawer |
| **Clock Out** | End your shift and print a clock-out receipt |
| **View Employee** | View your employee details |
| **Daily Sales Report** | Review the day's sales breakdown |
| **POS Settings** | Configure terminal-specific settings |
| **Close Day** | Run end-of-day procedures |
| **Gift Card Management** | Sell, reload, and check gift card balances |
| **My Settings** | Adjust your personal preferences |
| **Refresh Terminal** | Force a full data sync from the server |

## Layout Preferences

Nuclear remembers your personal layout preferences across every terminal you log into:

| Setting | Options |
|---------|---------|
| **Cart position** | Left or right side of the screen |
| **Menu position** | Left or right side of the screen |
| **Theme** | Light or Dark mode |
| **Modifier dialog** | Drilldown (step-by-step) or Inline Expanded (all at once) |

Access these from **My Settings** in the Management tab.

## Connection Status

A banner at the top of the screen indicates your connection to the server:

| Indicator | Meaning |
|-----------|---------|
| **No banner** | Connected and syncing normally |
| **Yellow banner** | Connection lost — working offline. All changes sync automatically when connectivity returns |
| **Red banner** | Extended disconnect or authentication error |

:::tip
Nuclear works fully offline. You can take orders, process cash payments, print kitchen tickets, and manage tables with no internet connection. Everything queues locally and syncs seamlessly when you reconnect.
:::

## Multi-Terminal Coordination

If your restaurant uses **hub-based coordination**, one terminal acts as the hub (typically the main register). This prevents split-brain conflicts when terminals temporarily lose connectivity.

- A **coordination banner** appears when your terminal is syncing with the hub
- If connectivity issues cause a lock, your manager can perform an **emergency unlock**
- All terminals share real-time order and table state

## Logging Out & Clocking Out

- **Log out**: Tap **Logout** to return to the PIN screen. This does not clock you out — another employee can log in on this terminal.
- **Clock out**: Use **Clock Out** in the Management tab to end your shift. This prints a clock-out receipt with your hours and tips.

## Next Steps

- **[Table Service](/user-guides/table-service)** — Learn how to manage tables, open orders, and serve guests in full-service mode.
- **[Express Orders](/user-guides/express-orders)** — Learn the counter-service workflow for fast order entry.
