---
title: "Project Structure"
description: "Directory layout, code organization conventions, and key modules"
sidebar_position: 2
---

# Project Structure

Nuclear follows a feature-based organization with a clear separation between the React frontend and the Rust (Tauri) backend. This guide maps out the directory structure and explains the conventions.

## Top-Level Layout

```
nuclear-pos/
├── src/                    # React frontend (TypeScript)
│   ├── App.tsx             # Root component, auth flow, initialization
│   ├── main.tsx            # React entry point
│   ├── index.css           # Global styles (Tailwind CSS 4)
│   ├── assets/             # Static assets (images, fonts)
│   ├── components/         # Shared UI components
│   ├── config/             # App configuration (AppConfig)
│   ├── features/           # Feature modules (screens/pages)
│   ├── hooks/              # Custom React hooks
│   ├── mocks/              # Test mock data factories
│   ├── services/           # Business logic and API layer
│   ├── stores/             # Zustand state management
│   ├── types/              # Shared TypeScript types
│   └── utils/              # Utility functions
├── src-tauri/              # Rust backend (Tauri 2)
│   ├── src/
│   │   ├── lib.rs          # Tauri plugin setup and command registration
│   │   ├── main.rs         # Entry point
│   │   ├── db/             # SQLite/SQLCipher database module
│   │   ├── websocket/      # WebSocket client (connect, reconnect, send/receive)
│   │   ├── sync/           # Sync queue worker
│   │   ├── printer/        # ESC/POS thermal printer driver
│   │   ├── communication/  # Inter-process communication
│   │   ├── update/         # Auto-update module
│   │   ├── credit_card_plugin.rs    # EMV terminal integration (PAX + Ingenico)
│   │   ├── customer_display_plugin.rs # Customer-facing display
│   │   ├── printer_plugin.rs        # Printer Tauri commands
│   │   └── terminal.rs              # Terminal identification
│   ├── Cargo.toml          # Rust dependencies
│   └── tauri.conf.json     # Tauri configuration
├── lib/                    # Generated types
│   └── types/
│       └── api.ts          # OpenAPI-generated TypeScript types
├── tests/                  # Test files
├── docs/                   # Documentation (Mintlify site)
└── package.json            # Node.js dependencies and scripts
```

## Frontend (`src/`)

### Features (`src/features/`)

Feature modules map to major app screens and workflows:

```
features/
├── login/                  # Authentication
│   └── components/
│       ├── PINLogin.tsx              # PIN entry keypad
│       └── RoleSelectionScreen.tsx   # Multi-role selection
├── pos/                    # Main POS experience
│   ├── pages/
│   │   └── PosPage.tsx              # Root POS page (6 tabs)
│   ├── components/
│   │   ├── common/                  # Shared POS components (headers, dialogs)
│   │   ├── table/                   # Table grid, table tiles, room tabs
│   │   ├── express/                 # Express mode queue and order entry
│   │   ├── fast-bar/                # Fast bar mode components
│   │   ├── order-entry/             # Menu browsing, item entry, modifier dialogs
│   │   ├── orders/                  # Order list, order details
│   │   ├── payments/                # Payment screens, tip entry, split UI
│   │   ├── management/              # Management tab (11 function buttons)
│   │   └── scheduled-orders/        # Scheduled/future order management
│   └── utils/                       # POS-specific utilities
└── setup/                  # Initial setup wizard
    ├── RestaurantSetupPage.tsx       # Restaurant ID entry
    └── TerminalRegistrationPage.tsx  # Terminal activation
```

### Services (`src/services/`)

All business logic lives in services. Components never call the server directly — they go through the service layer:

```
services/
├── api/                        # REST API client (openapi-fetch)
├── auth/                       # Authentication (login, logout, token management)
│   └── auth.events.ts          # Auth event bus (requestLogout, etc.)
├── batch/                      # Credit card batch settlement
├── cash-drawer/                # Cash drawer assignment and operations
├── cash-flow/                  # Cash flow record tracking (paid-in/out)
├── checkout/                   # Checkout flow orchestration
│   └── checkout.offline.ts            # Offline checkout flow
├── coordination/               # Hub-based multi-terminal coordination
├── credit-card/                # Credit card processing helpers
├── customer-display/           # Customer-facing secondary display
├── customers/                  # Customer management
├── diagnostics/                # Local diagnostics logging
├── employee-preferences/       # Theme, layout, modifier dialog preferences
├── employee-timesheet/         # Clock in/out operations
├── eod/                        # End-of-day procedures
├── express-order-types/        # Express order type configuration
├── function-buttons/           # Configurable action buttons
├── gift-card/                  # Gift card operations (sell, reload, redeem)
├── kitchen-ticket-hold-print-events/  # Kitchen hold event tracking
├── linecuts/                   # Void/comp/discount reason management
├── menu/                       # Menu data helpers
├── order/                      # Order CRUD, lifecycle, and helpers
│   ├── orders.service.ts       # Core order operations
│   ├── merge-line-items.ts     # Line item merging logic
│   ├── pending-discount.ts     # Pending discount tracking
│   ├── pending-split.ts        # Pending split tracking
│   └── pending-remove-tax.ts   # Pending tax removal
├── payments/                   # Payment processing
│   ├── payments.service.ts                    # Core payment CRUD
│   ├── credit-card-payment.orchestrator.ts    # CC flow orchestration
│   ├── credit-card-payment.machine.ts         # CC state machine
│   ├── card-terminal.flow.ts                  # EMV terminal communication
│   ├── pending-credit-card-payment.storage.ts # Recovery for interrupted CC payments
│   ├── offline-card-upload-sync.service.ts    # Store-and-forward CC sync
│   ├── pending-offline-card-upload.storage.ts # Offline CC transaction storage
│   ├── pending-tip-recovery.ts                # Failed tip adjustment recovery
│   └── pending-local-payment-recovery.ts      # Interrupted local payment recovery
├── permissions/                # Permission checking
├── pos-activation/             # Terminal activation
├── printers/                   # Print routing and kitchen hold scheduler
│   ├── printers.service.ts              # Print zone routing
│   └── kitchen-ticket-hold.scheduler.ts # 15-second hold scheduler
├── receipts/                   # Receipt generation
├── reports/                    # Sales and daily reporting
│   ├── daily-summary/
│   │   └── daily-summary.offline.ts   # Offline DSR generation from cached data
│   └── local-sales-runtime.ts         # Local sales calculations
├── business-date/                 # Local business date calculation
├── transfer-history/              # Transfer audit trail (table, server, guest transfers)
├── hub/                           # Hub event coordination
├── rust-bridge/                # TypeScript ↔ Rust bridge
│   ├── index.ts                # Re-exports + initRustBackend()
│   ├── database.ts             # SQLite operations
│   ├── websocket.ts            # WebSocket operations
│   ├── sync.ts                 # Sync queue operations
│   ├── hub.ts                  # Hub coordination operations
│   ├── secure-storage.ts       # Secure key-value storage
│   ├── ws-actions.ts           # WebSocket action constants
│   ├── update.ts               # Auto-update operations
│   └── db/                     # Domain-specific DB queries
│       ├── init.ts
│       ├── printers.ts
│       ├── alternate-prices.ts
│       ├── cash-drawers.ts
│       ├── cash-flow-records.ts
│       ├── checkout-configs.ts
│       ├── credit-card-configs.ts
│       ├── customers.ts
│       ├── employees.ts
│       ├── employee-preferences.ts
│       ├── employee-time-sheets.ts
│       ├── emv-devices.ts
│       ├── express-order-types.ts
│       ├── hub-snapshot.ts
│       ├── linecut-history.ts
│       ├── orders.ts
│       ├── payments.ts
│       ├── payment-methods.ts
│       ├── rooms.ts
│       ├── tables.ts
│       ├── tax-configs.ts
│       └── transfer-history.ts
├── sales/                      # Sale/check management
├── scheduled-order-print-events/ # Scheduled order print events
├── sentry/                     # Error tracking
├── settings/                   # Tax, CC, order entry config
├── storage/                    # Tauri Store (key-value persistence)
│   └── AuthStorage             # Auth token and user data persistence
├── sync-queue.ts               # executeOrQueue() pattern
├── table/                      # Table management
└── terminal-registration/      # Terminal setup
```

### Hooks (`src/hooks/`)

Custom React hooks provide reusable logic:

| Hook | Purpose |
|------|---------|
| `useOrderDraft` | Order draft state machine — the core order editing hook |
| `useMenuData` | Menu category and item data access |
| `useExpressOrderTypes` | Express order type configuration |
| `useCoordinationStatus` | Hub coordination status monitoring |
| `useHubSync` | Hub-based sync coordination |
| `useAPI` | REST API client hook |
| `useDialog` | Dialog/modal management |
| `useLongPress` | Long-press gesture handling |
| `useSyncStatus` | Server sync status monitoring |
| `useTheme` | Theme switching (light/dark) |
| `useUpdateService` | App auto-update |

#### `useOrderDraft` — The Core Hook

The `useOrderDraft` hook is Nuclear's most complex piece of logic, split across ~16 files:

| File | Responsibility |
|------|---------------|
| `useOrderDraft.ts` | Main hook entry point and orchestration |
| `useOrderDraft.types.ts` | Type definitions (DraftLineItem, DraftModifier, GratuityType) |
| `useOrderDraft.reducer.ts` | State machine / reducer logic |
| `useOrderDraft.items.ts` | Add, remove, update, clone items |
| `useOrderDraft.sending.ts` | Send items to kitchen / server |
| `useOrderDraft.pricing.ts` | Price calculation (cash + card columns) |
| `useOrderDraft.taxes.ts` | Tax computation (exclusive + inclusive) |
| `useOrderDraft.totals.ts` | Order total calculation |
| `useOrderDraft.gratuity.ts` | Auto-gratuity logic |
| `useOrderDraft.linecuts.ts` | Void/comp/discount operations |
| `useOrderDraft.split.ts` | Item splitting |
| `useOrderDraft.split-modifiers.ts` | Split with modifier handling |
| `useOrderDraft.unsplit-local.ts` | Local unsplit operations |
| `useOrderDraft.hydration.ts` | Rehydrate draft from server state |
| `useOrderDraft.reconcile.ts` | Reconcile local state with server |
| `useOrderDraft.converters.ts` | Convert draft items to API format |
| `useOrderDraft.requests.ts` | Build API request payloads |
| `useOrderDraft.pending-replay.ts` | Replay pending items after send |

### Stores (`src/stores/`)

Zustand store with 14+ slices:

```
stores/
├── appStore.ts             # Main Zustand store definition
├── index.ts                # Public exports
├── SyncManager.ts          # Sync orchestration class
├── selectors.ts            # Memoized selectors
├── selectors/              # Domain-specific selectors
├── slices/                 # One slice per domain
│   ├── rooms.slice.ts
│   ├── tables.slice.ts
│   ├── orders.slice.ts
│   ├── line-items.slice.ts
│   ├── menu.slice.ts
│   ├── printers.slice.ts
│   ├── terminal-printers.slice.ts
│   ├── payments.slice.ts
│   ├── permissions.slice.ts
│   ├── settings.slice.ts
│   ├── sync.slice.ts
│   ├── express-order-types.slice.ts
│   ├── linecuts.slice.ts
│   └── function-buttons.slice.ts
└── sync/                   # Sync-related modules
    ├── sync.hydration.ts           # Hydrate store from SQLite on startup
    ├── sync.refresh.ts             # Full refresh from server
    ├── sync.ws-subscriptions.ts    # WebSocket push event handlers
    ├── sync.ws-handlers.employees.ts # Employee-specific WS handlers
    └── sync.db.ts                  # SQLite read/write helpers
```

## Backend (`src-tauri/src/`)

The Rust backend handles system-level operations:

| Module | Responsibility |
|--------|---------------|
| `db/` | SQLite (SQLCipher) — connection, migrations, 30+ domain-specific CRUD modules |
| `websocket/` | WebSocket client — connect, reconnect (exponential backoff), send/receive |
| `sync/` | Sync queue worker — replay pending mutations on reconnect |
| `printer/` | ESC/POS thermal printer — format tickets, send raw bytes (11 sub-modules) |
| `credit_card_plugin.rs` | EMV terminal integration (PAX PosLink + Ingenico) |
| `customer_display_plugin.rs` | Customer-facing secondary display |
| `printer_plugin.rs` | Tauri commands for printer operations |
| `communication/` | Inter-process and hub communication |
| `hub/` | Hub server, client, reconciler (3575+ lines), TLS, discovery, protocol, snapshot, sync |
| `sync/split_resolution.rs` | Split conflict resolution across terminals (1468+ lines) |
| `connectivity_plugin.rs` | Android network state detection |
| `secure_storage.rs` | Android keystore integration for secure credential storage |
| `update/` | Auto-update mechanism (desktop + Android OTA) |

### Rust DB Modules (`src-tauri/src/db/`)

The database layer includes 30+ specialized modules:

| Module | Data |
|--------|------|
| `orders.rs` | Order storage and queries |
| `line_items.rs` | Line item storage |
| `line_item_id_mappings.rs` | Line item ID mapping for sync |
| `employees.rs` | Employee data (cached for offline login) |
| `printers.rs` | Printer configurations |
| `menu.rs` | Menu data cache |
| `alternate_prices.rs` | Alternate/dual pricing data |
| `cash_drawers.rs` | Cash drawer assignments |
| `cash_flow_records.rs` | Paid-in/paid-out records |
| `checkout_configs.rs` | Checkout configuration |
| `customers.rs` | Customer records |
| `emv_devices.rs` | EMV terminal configurations |
| `hub_snapshot.rs` | Hub coordination snapshots |
| `payment_methods.rs` | Custom payment type definitions |
| `rooms.rs` | Room/dining area definitions |
| `tables.rs` | Table configurations |
| `tax_configs.rs` | Tax rate configurations |
| `transfer_history.rs` | Transfer audit trail records |
| `linecut_history.rs` | Void/comp/discount history |
| `snapshot_cache.rs` | Hub snapshot caching |

### Rust Printer Modules (`src-tauri/src/printer/`)

11 sub-modules handle different receipt and ticket types:

| Module | Purpose |
|--------|---------|
| `kitchen_ticket.rs` | Kitchen ticket formatting |
| `receipt.rs` | Customer receipt formatting |
| `guest_check.rs` | Guest check formatting |
| `clock_out_receipt.rs` | Shift clock-out receipt |
| `gift_card_receipt.rs` | Gift card transaction receipts |
| `escpos.rs` | ESC/POS command generation |
| `network.rs` | TCP network printer communication |
| `usb.rs` | USB printer communication |

## Key Conventions

1. **Feature-based organization** — UI code grouped by feature (login, pos, setup), not by component type
2. **Service layer pattern** — All business logic in services; components only handle rendering and user interaction
3. **Generated API types** — TypeScript types generated from OpenAPI spec (`npm run codegen`)
4. **Rust bridge** — Frontend communicates with Rust via Tauri `invoke()` calls, wrapped in typed TypeScript functions
5. **Slice-based store** — Each domain has its own Zustand slice for independent state management
6. **Path aliases** — `@/` maps to `src/` for clean, absolute imports
7. **Co-located tests** — Test files live next to the code they test (`.test.ts` / `.test.tsx`)

## Next Steps

- **[Data Flow](/developer/data-flow)** — Understand WebSocket communication, the sync queue, and offline data synchronization.
- **[State Management](/developer/state-management)** — Deep dive into the Zustand store and the order draft hook.
