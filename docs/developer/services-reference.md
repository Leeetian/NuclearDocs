---
title: "Services Reference"
description: "Service catalog, Rust bridge, WebSocket actions, and the sync queue pattern"
sidebar_position: 8
---

# Services Reference

All business logic in Nuclear lives in the **services layer** (`src/services/`). Services encapsulate API communication, data transformation, and business rules. Components never call the server directly — they always go through a service.

## Service Catalog

### Core Order and Payment Services

| Service | Path | Description |
|---------|------|-------------|
| **OrdersService** | `services/order/orders.service.ts` | Order CRUD: create, update, list, get with line items |
| **PaymentsService** | `services/payments/payments.service.ts` | Payment processing: store, list, get pre-auth, tip adjustment |
| **CheckoutService** | `services/checkout/checkout.service.ts` | Checkout flow orchestration |
| **SalesService** | `services/sales/` | Sale/check management for split payments |
| **BatchService** | `services/batch/` | Credit card batch settlement |

### Menu and Configuration

| Service | Path | Description |
|---------|------|-------------|
| **MenuService** | `services/menu/` | Menu data helpers and navigation utilities |
| **ExpressOrderTypesService** | `services/express-order-types/` | Express order type configuration |
| **LinecutsService** | `services/linecuts/` | Void/comp/discount reason management |
| **FunctionButtonsService** | `services/function-buttons/` | Configurable action button layouts |
| **SettingsService** | `services/settings/` | Tax, CC, order entry, and terminal configuration |

### Printing

| Service | Path | Description |
|---------|------|-------------|
| **PrintersService** | `services/printers/printers.service.ts` | Print zone routing and ticket generation |
| **KitchenTicketHoldScheduler** | `services/printers/kitchen-ticket-hold.scheduler.ts` | Background hold timer (15-second tick) |
| **KitchenTicketHoldPrintEventsService** | `services/kitchen-ticket-hold-print-events/` | Hold event tracking and claim management |
| **ScheduledOrderPrintEventsService** | `services/scheduled-order-print-events/` | Scheduled order auto-print events |
| **ReceiptsService** | `services/receipts/` | Receipt formatting and generation |

### Payment Hardware

| Service | Path | Description |
|---------|------|-------------|
| **CreditCardPaymentOrchestrator** | `services/payments/credit-card-payment.orchestrator.ts` | CC payment flow state machine orchestration |
| **CardTerminalFlow** | `services/payments/card-terminal.flow.ts` | EMV terminal communication (PAX + Ingenico) |
| **GiftCardService** | `services/gift-card/` | Gift card sell, reload, balance check, and redemption |

### Employee and Authentication

| Service | Path | Description |
|---------|------|-------------|
| **AuthService** | `services/auth/` | Authentication: login, logout, token management |
| **AuthEvents** | `services/auth/auth.events.ts` | Auth event bus (requestLogout with reason) |
| **EmployeeTimesheetService** | `services/employee-timesheet/` | Clock in/out, shift status tracking |
| **PermissionsService** | `services/permissions/` | Permission checking and manager authorization |
| **EmployeePreferencesService** | `services/employee-preferences/` | Theme, layout, modifier dialog preferences |

### Cash Management

| Service | Path | Description |
|---------|------|-------------|
| **CashDrawerService** | `services/cash-drawer/` | Cash drawer assignment and operations |
| **CashFlowService** | `services/cash-flow/` | Cash flow tracking (paid-in/paid-out records) |

### Transfers and History

| Service | Path | Description |
|---------|------|-------------|
| **TransferHistoryService** | `services/transfer-history/` | Transfer audit trail — table, server, and guest transfer history |

### Offline and Recovery

| Service | Path | Description |
|---------|------|-------------|
| **OfflineCheckoutService** | `services/checkout/checkout.offline.ts` | Offline end-of-day checkout procedures |
| **OfflineCardUploadSyncService** | `services/payments/offline-card-upload-sync.service.ts` | Store-and-forward CC transaction sync |
| **PendingTipRecovery** | `services/payments/pending-tip-recovery.ts` | Recovery for failed tip adjustments |
| **PendingLocalPaymentRecovery** | `services/payments/pending-local-payment-recovery.ts` | Recovery for interrupted local payments |
| **LocalBusinessDateService** | `services/business-date/` | Business date calculation without server |
| **RestaurantTimezoneService** | `services/business-date/` | Timezone-aware date operations |

### Infrastructure

| Service | Path | Description |
|---------|------|-------------|
| **CoordinationService** | `services/coordination/` | Hub-based multi-terminal coordination |
| **CustomerDisplayService** | `services/customer-display/` | Customer-facing secondary display |
| **CustomersService** | `services/customers/` | Customer management |
| **DiagnosticsService** | `services/diagnostics/` | Local diagnostics logging |
| **SentryService** | `services/sentry/` | Error tracking and reporting |
| **StorageService** | `services/storage/` | Tauri Store (key-value persistence) |
| **PosActivationService** | `services/pos-activation/` | Terminal activation |
| **TerminalRegistrationService** | `services/terminal-registration/` | Terminal setup and registration |
| **ReportsService** | `services/reports/` | Sales and daily reporting |
| **EodService** | `services/eod/` | End-of-day procedures |

## Rust Bridge (`src/services/rust-bridge/`)

The Rust bridge provides typed TypeScript wrappers for Tauri `invoke()` commands. It's the communication layer between the React frontend and the Rust backend.

### Module Structure

```
services/rust-bridge/
├── index.ts            # Re-exports + initRustBackend()
├── database.ts         # SQLite operations
├── websocket.ts        # WebSocket operations
├── sync.ts             # Sync queue operations
├── hub.ts              # Hub coordination operations
├── secure-storage.ts   # Secure key-value storage
├── ws-actions.ts       # WebSocket action constants
├── update.ts           # Auto-update operations
└── db/                 # Domain-specific DB queries
    ├── init.ts
    ├── printers.ts
    ├── alternate-prices.ts
    ├── cash-drawers.ts
    ├── cash-flow-records.ts
    ├── checkout-configs.ts
    ├── credit-card-configs.ts
    ├── customers.ts
    ├── employees.ts
    ├── employee-preferences.ts
    ├── employee-time-sheets.ts
    ├── emv-devices.ts
    ├── express-order-types.ts
    ├── hub-snapshot.ts
    ├── linecut-history.ts
    ├── orders.ts
    ├── payments.ts
    ├── payment-methods.ts
    ├── rooms.ts
    ├── tables.ts
    ├── tax-configs.ts
    └── transfer-history.ts
```

### Key Functions

#### Database Operations

```typescript
await initDatabase();                    // Initialize SQLite (SQLCipher)
await getDueKitchenHoldOrders();         // Query orders with expired holds
await getOrderById(orderId);             // Get order from local cache
await getOrderWithLineItemsLocal(id);    // Get order + line items from cache
await cacheOrderWithLineItems(order, items); // Write order to cache
await getEmployeeById(employeeId);       // Get employee (cached for offline login)
await upsertEmployee(employee);          // Update employee in cache
await deleteEmployees(ids);              // Remove employees from cache
```

#### WebSocket Operations

```typescript
await wsInit();                          // Initialize WebSocket client
await wsConnect(baseUrl, token, terminalId); // Connect with terminal JWT
await wsRequest<T>(action, payload, key); // Send request, wait for response
await wsIsConnected();                   // Check connection status
await onWsEvent(callback);              // Subscribe to push events
await onWsStateChange(callback);        // Subscribe to connection changes
await wsDisconnect();                    // Disconnect
```

#### Hub Operations

```typescript
await hubIsConnected();                  // Check if hub is reachable
await hubPublishCommand(command);        // Publish command to all terminals
```

#### Sync Operations

```typescript
await syncInit();                        // Initialize sync worker
await syncNotifyConnection(isConnected); // Notify worker of connection change
await enqueueSyncItem(action, payload, key); // Queue item for sync
await resetDatabase();                   // Wipe and re-initialize database

// Store-and-forward (offline CC)
await uploadPendingOfflineCardTransactions(); // Upload stored offline CC transactions
await getPendingOfflineCardUploads();         // Check for pending offline CC uploads
```

### WebSocket Action Constants

All WebSocket actions are defined in `ws-actions.ts`:

```typescript
export const WS_ACTIONS = {
  // Orders
  ORDERS_CREATE: 'orders.create',
  ORDERS_UPDATE: 'orders.update',
  ORDERS_LIST: 'orders.list',
  ORDERS_DETAIL: 'orders.detail',

  // Payments
  PAYMENTS_STORE: 'payments.store',
  PAYMENTS_LIST: 'payments.list',
  PAYMENTS_GET_PREAUTH: 'payments.get_preauth',
  PAYMENTS_UPDATE_TIP: 'payments.update_tip',
  PAYMENTS_CLOSE_ALL_TIPS: 'payments.close_all_tips',

  // Menu
  MENU_LIST: 'menu.list',

  // Printers
  PRINTERS_LIST: 'printers.list',

  // Employees
  EMPLOYEES_LIST: 'employees.list',

  // Settings
  SETTINGS_GET: 'settings.get',

  // Batch
  BATCH_SETTLE: 'batch.settle',
  BATCH_SUMMARY: 'batch.summary',

  // ... additional actions
};
```

## The `executeOrQueue` Pattern

The `executeOrQueue()` function (`src/services/sync-queue.ts`) is the core pattern for all server-bound mutations:

```typescript
async function executeOrQueue<T>(
  action: string,
  payload: unknown,
  options: ExecuteOrQueueOptions
): Promise<OperationResult<T>>
```

### Usage in Services

```typescript
// In OrdersService
export async function createOrder(request: CreateOrderRequest) {
  return executeOrQueue<CreateOrderResult>(
    WS_ACTIONS.ORDERS_CREATE,
    request,
    { serviceName: 'OrdersService' }
  );
}
```

### Behavior

1. Check WebSocket connection status
2. **Connected** → Send via `wsRequest()`, handle response
3. **Offline** (or transient error) → Queue in SQLite sync queue with idempotency key
4. Return optimistic success to the caller

### Error Classification

```typescript
const PERMANENT_ERROR_PATTERNS = [
  'Unique constraint',
  'Foreign key constraint',
  'not found',
  'Invalid',
  'Validation',
  'already exists',
  // Permission errors
];
```

- **Permanent errors** — Returned to caller as failures (not queued for retry)
- **Transient errors** — Queued in SQLite for automatic replay on reconnect

## REST API Client

For non-WebSocket operations (e.g., terminal activation, initial auth), Nuclear uses `openapi-fetch` with generated types:

```typescript
// src/services/api/api.client.ts
import createClient from 'openapi-fetch';
import type { paths } from '../../lib/types/api';

const client = createClient<paths>({ baseUrl: API_BASE_URL });
```

The types are generated from the backend's OpenAPI spec via `npm run codegen`.

## Next Steps

- **[Testing](/developer/testing)** — Learn about the test setup, patterns, and how to run tests.
- **[Architecture](/developer/architecture)** — Review the high-level architecture and design decisions.
