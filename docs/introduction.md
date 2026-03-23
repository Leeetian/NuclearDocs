---
slug: /
sidebar_position: 1
title: Nuclear POS
description: The modern, offline-first point-of-sale system built for restaurants
---

# Welcome to Nuclear

![Nuclear](/img/logo.png)

Nuclear is a full-featured point-of-sale system purpose-built for restaurants. It runs natively on Windows, macOS, Linux, and Android tablets — designed to keep your front-of-house running smoothly even when the internet isn't.

## What Nuclear Does

| Feature | Description |
|---------|-------------|
| **Table Service** | Visual floor plan with real-time table status. Seat-based ordering, meal coursing, table transfers, and multi-room support. |
| **Express & Counter** | Streamlined counter-service mode for takeout, delivery, dine-in, and phone orders. Named orders with configurable order types. |
| **Fast Bar** | Purpose-built for bar service. One-tap tab creation, pre-authorized cards, and quick payment buttons for cash, card, and gift card. |
| **Kitchen Printing** | Automatic ticket routing by print zone with hold-and-fire coursing. Timed holds auto-release across terminals. ESC/POS thermal printer support. |
| **Payments** | Cash, credit card (PAX and Ingenico EMV), gift cards, custom payment types, and tabs. Split checks by seat, equal split, or custom amounts. Dual pricing and non-cash fee support. |
| **Offline-First** | Every operation works without internet. Orders queue locally with idempotency keys and sync automatically when connectivity returns. Encrypted local database keeps data safe. |

## Additional Capabilities

- **Split Checks** — Split by seat, equal split, or custom amounts. Each portion pays independently with any payment method.
- **Voids, Comps & Discounts** — Manager-authorized linecuts with full audit trail and configurable reasons.
- **Auto-Gratuity** — Configurable thresholds for large party gratuity by guest count or check amount.
- **Gift Card Management** — Sell, reload, and redeem gift cards directly from the POS.
- **Scheduled Orders** — Accept future pickup and delivery orders with countdown timers and auto-print.
- **Batch Settlement** — Close credit card batches with tip finalization. Supports PAX and Ingenico terminals.
- **Cash Drawer Tracking** — Assign drawers to employees, track paid-in/out, and reconcile at end of shift.
- **Daily Summary Reports** — Comprehensive sales breakdown by category, payment type, and employee.
- **Multi-Terminal Coordination** — Hub-based architecture prevents split-brain conflicts when terminals lose connectivity.
- **Customer Display** — Secondary screen shows order details and totals to the guest in real-time.
- **Role-Based Permissions** — 50+ granular permissions control access to every feature.
- **Light & Dark Themes** — Per-employee preference that follows you across terminals.
- **Open Price Items** — Enter custom prices for market-price items with manager authorization.
- **Loyalty Program** — Customer loyalty points, rewards redemption, and transaction tracking integrated at checkout.
- **Transfers** — Transfer orders between tables, reassign to different servers, or move individual guests between checks.
- **Offline Checkout** — Full end-of-day procedures work without internet including DSR generation from cached data.
- **Auto Batch Settlement** — Configurable automatic batch close at scheduled times so you never forget to settle.
- **Store-and-Forward** — Credit card transactions can be stored offline and forwarded to the processor when connectivity returns.
- **Auto-Updates** — Desktop and Android OTA updates with version management.

## System Requirements

| Platform | Details |
|----------|---------|
| **Desktop** | Windows 10+, macOS 12+, or Linux — native Tauri app |
| **Android** | Android 8.0+ tablet — APK distribution |
| **Network** | Internet for initial setup; fully functional offline after first sync |
| **Printers** | ESC/POS thermal printers (network TCP or USB) |
| **EMV Terminals** | PAX S300/S80 or Ingenico Lane/Desk series (optional) |

## How It Works

Nuclear uses a **three-tier architecture** that keeps your restaurant running no matter what:

```mermaid
graph LR
    A[React UI] --> B[Zustand Store]
    B <--> C[Encrypted SQLite]
    B <--> D[WebSocket]
    D <--> E[Cloud Server]
    C --> F[Offline Queue]
    F --> D
```

1. **In-Memory Store** — Zustand powers the UI with instant state updates
2. **Local Database** — Encrypted SQLite persists everything for offline operation
3. **Cloud Sync** — WebSocket maintains real-time sync across all terminals

When you're online, changes sync instantly across every terminal. When you're offline, operations queue locally and replay seamlessly when connectivity returns.

## Who This Is For

| Audience | Description | Start Here |
|----------|-------------|------------|
| **Restaurant Staff** | Step-by-step guides for every shift: logging in, taking orders, processing payments, managing tables, and closing out the day. | [Getting Started](/user-guides/getting-started) |
| **Managers & Admins** | Configure menus, employees, payments, restaurant settings, promotions, and access reports from the web admin panel. | [Admin Panel Overview](/admin-panel/overview) |
| **Developers** | Technical documentation covering architecture, data flow, state management, the service layer, and testing patterns. | [Architecture](/developer/architecture) |
