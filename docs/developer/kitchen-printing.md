---
title: "Kitchen Printing"
description: "Print zone routing, hold scheduler, claim system, ESC/POS commands, and cross-terminal coordination"
sidebar_position: 6
---

# Kitchen Printing (Developer)

Kitchen printing is one of the most complex subsystems in Nuclear. It spans the React frontend (hold UI, print events), the Rust backend (ESC/POS formatting, raw socket printing), and the server (print zone config, hold state management).

## System Overview

```mermaid
flowchart TD
    A[User taps Send] --> B[OrdersService.updateOrder]
    B --> C[Server processes items]
    C --> D{Item held?}
    D -->|No| E[Server triggers print]
    D -->|Yes| F[Server stores hold state]
    E --> G[Rust printer module]
    G --> H[ESC/POS thermal printer]
    F --> I[Hold scheduler tick]
    I --> J{Timer expired?}
    J -->|Yes| K[Claim item]
    K --> L[Print via Rust]
    J -->|No| I
```

## Print Zone Routing

Each menu item is assigned to one or more **print zones**. Each terminal has printer assignments mapped to these zones.

### Routing Logic

```mermaid
flowchart TD
    A[Line item sent] --> B[Get item's print zone IDs]
    B --> C[Get terminal's printer assignments]
    C --> D[Match zones to printers]
    D --> E[Generate ticket for each matched printer]
    E --> F[Send ESC/POS bytes to printer]
```

### Key Data Structures

| Entity | Source | Description |
|--------|--------|-------------|
| **Print Zones** | Server config | Logical groupings (Hot Kitchen, Cold Kitchen, Bar, Expo) |
| **Terminal Printers** | Server config per terminal | Maps this terminal's printer assignments to zones |
| **Printers** | Server config | Physical printer details (IP address, port, model) |

### Relevant Files

```
src/services/printers/
├── printers.service.ts              # Print routing logic
├── kitchen-ticket-hold.scheduler.ts # Background hold timer

src-tauri/src/
├── printer/                         # ESC/POS driver module (11 sub-modules)
│   ├── mod.rs                       # Module root
│   ├── kitchen_ticket.rs            # Kitchen ticket formatting
│   ├── receipt.rs                   # Customer receipt formatting
│   ├── guest_check.rs              # Guest check formatting
│   ├── clock_out_receipt.rs         # Shift clock-out receipt
│   ├── gift_card_receipt.rs         # Gift card transaction receipt
│   ├── escpos.rs                   # ESC/POS command generation
│   ├── network.rs                  # TCP network printer communication
│   └── usb.rs                      # USB printer communication
├── printer_plugin.rs                # Tauri commands for printing

src/services/kitchen-ticket-hold-print-events/
└── kitchen-ticket-hold-print-events.service.ts  # Hold event tracking

src/services/scheduled-order-print-events/
└── ...                              # Scheduled order print events
```

## Kitchen Ticket Hold Scheduler

The hold scheduler is a background timer that runs every **15 seconds**. It checks for held items whose timers have expired and triggers printing.

### Implementation

```typescript
// src/services/printers/kitchen-ticket-hold.scheduler.ts
export function startKitchenTicketHoldScheduler(
  options?: { intervalMs?: number }
): void {
  const intervalMs = options?.intervalMs ?? 15_000; // 15 seconds

  setInterval(async () => {
    // 1. Check if this terminal has active kitchen printers
    // 2. Query SQLite for orders with expired holds
    // 3. For each expired hold, attempt to claim and print
  }, intervalMs);
}
```

### Scheduler Flow (Each Tick)

```mermaid
flowchart TD
    A[15-second tick] --> B{Already in-flight?}
    B -->|Yes| Z[Skip this tick]
    B -->|No| C[Check terminal has kitchen printers]
    C --> D{Active kitchen zone?}
    D -->|No| Z
    D -->|Yes| E[Query expired holds from SQLite]
    E --> F{Any expired?}
    F -->|No| Z
    F -->|Yes| G[For each expired order]
    G --> H[Refresh order from server]
    H --> I[Attempt claim via WebSocket]
    I --> J[Print to matched printers]
```

### Concurrency Control

The scheduler limits concurrent order refreshes to prevent overwhelming printers or the network:

```typescript
const ORDER_REFRESH_CONCURRENCY = 8; // Max 8 concurrent order refreshes per tick
```

## Claim System

The claim system prevents duplicate printing when multiple terminals run the hold scheduler simultaneously.

### How Claims Work

1. Terminal detects an expired hold during a scheduler tick
2. Terminal sends a **claim request** to the server via WebSocket
3. Server grants the claim with a **120-second TTL**
4. Only the claiming terminal prints the ticket
5. If the claim expires (terminal crashed or went offline), another terminal can claim it

### Claim TTL (120 seconds)

The 120-second TTL provides a safety net:

- **Normal case**: Terminal claims, prints, and releases in well under 5 seconds
- **Failure case**: Terminal crashes after claiming → claim expires after 120 seconds → another terminal picks it up
- This guarantees no held item is permanently stuck in a "claimed" state

## Print Status Lifecycle

Each held item transitions through these print statuses:

```mermaid
stateDiagram-v2
    [*] --> U: Item created
    U --> H: Hold applied
    H --> C: Claimed by terminal
    C --> P: Print successful
    C --> H: Claim expired (120s TTL)
    H --> F: Manual fire by user
    F --> P: Print successful
    U --> P: Immediate print (no hold)
```

| Code | Status | Description |
|------|--------|-------------|
| `U` | Unsent | Item not yet sent to kitchen |
| `H` | Held | Held, waiting for manual fire or timer expiry |
| `C` | Claimed | Claimed by a terminal for printing (120s TTL) |
| `F` | Fired | Manually fired by user, printing in progress |
| `P` | Printed | Successfully printed on kitchen printer |

## Cross-Terminal Printing Challenges

### The Problem

Multiple terminals may be running the hold scheduler simultaneously. Without coordination:
- Terminal A and Terminal B both detect an expired hold
- Both attempt to print → **duplicate kitchen tickets**

### The Solution

The claim system provides distributed locking:

1. Only one terminal can successfully claim a held item
2. The server enforces claim uniqueness (first-come, first-served)
3. Failed claim attempts are silently skipped
4. Expired claims allow recovery from terminal failures

### Edge Cases

| Scenario | Behavior |
|----------|----------|
| Two terminals claim simultaneously | Server grants to first requester; second gets rejection |
| Claiming terminal goes offline | Claim expires after 120s; another terminal claims |
| Printer offline | Claim held; retry on next scheduler tick |
| No terminals have kitchen printers | No scheduler runs; no claims attempted |
| Hub terminal loses connectivity | Other terminals still operate independently for claims |

## ESC/POS Thermal Printer Commands

The Rust printer module (`src-tauri/src/printer/`) generates raw ESC/POS byte sequences for thermal printers.

### Supported Commands

| Feature | ESC/POS Command |
|---------|----------------|
| Bold text | `ESC E 1` / `ESC E 0` |
| Text size (double width/height) | `GS ! n` |
| Text alignment | `ESC a n` (0=left, 1=center, 2=right) |
| Paper cut | `GS V 66 n` |
| Line feed | `LF` |
| Printer initialize | `ESC @` |

### Kitchen Ticket Format

A typical kitchen ticket:

```
================================
        TABLE 5 - SEAT 1
     Server: John D.
     2:45 PM
================================

1x  Ribeye Steak
    - MR (medium rare)
    - Side: Mashed Potatoes
    ** NOTE: No mushrooms

1x  Caesar Salad
    - Dressing on side

================================
```

### Printer Communication

| Method | Implementation |
|--------|---------------|
| **Network (TCP)** | Raw TCP socket to printer at IP:port — works across the local network |
| **USB** | Direct USB connection — platform-dependent implementation |

Both methods send raw ESC/POS bytes directly. No printer driver installation required.

## Scheduled Order Printing

Nuclear also supports automatic printing for scheduled (future) orders:

1. A scheduled order has a pickup/delivery time
2. At a configurable lead time before the scheduled time, kitchen tickets auto-print
3. The `ScheduledOrderPrintEventsService` manages the timing
4. Uses the same print routing and ESC/POS infrastructure as regular orders

## Reprint Flow

When a user requests a reprint:

1. System fetches the original line items for the order
2. Regenerates ESC/POS ticket data
3. Sends to the same print zone printers as the original
4. Reprinted ticket is marked as "REPRINT" in the header

## Next Steps

- **[State Management](/developer/state-management)** — Understand how print state is tracked in the Zustand store.
- **[Services Reference](/developer/services-reference)** — See the full service catalog including printer services.
