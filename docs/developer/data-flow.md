---
title: "Data Flow"
description: "WebSocket communication, sync queue, offline synchronization, and hub coordination"
sidebar_position: 3
---

# Data Flow

This document covers how data moves between the React frontend, the Rust backend, and the cloud server in Nuclear. The system is built around a WebSocket connection with an offline-capable sync queue and hub-based multi-terminal coordination.

## WebSocket Connection

The Rust backend manages the WebSocket connection to the Nuclear server. The frontend interacts with it through the Rust bridge (`src/services/rust-bridge/websocket.ts`).

### Connection Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Disconnected
    Disconnected --> Connecting: wsConnect()
    Connecting --> Connected: Handshake success
    Connecting --> Disconnected: Auth error (4001/4002/4003)
    Connected --> Disconnected: Connection lost
    Disconnected --> Connecting: Auto-reconnect (exponential backoff)
```

### Reconnection with Exponential Backoff

When the connection drops, the Rust WebSocket client automatically reconnects:

| Attempt | Delay |
|---------|-------|
| 1st retry | ~1 second |
| 2nd retry | ~2 seconds |
| 3rd retry | ~4 seconds |
| 4th retry | ~8 seconds |
| Continues | Doubles up to max interval |
| On success | Backoff resets |

### Authentication

The WebSocket connection authenticates with a **terminal JWT**:

```typescript
// src/services/rust-bridge/websocket.ts
await wsConnect(baseUrl, terminalToken, terminalId);
```

Auth error codes from the server:

| Code | Meaning |
|------|---------|
| `4001` | Terminal deactivated or not found |
| `4002` | Invalid terminal token |
| `4003` | Token expired |

### Request/Response Pattern

The frontend sends typed requests via WebSocket and receives typed responses:

```typescript
// src/services/rust-bridge/websocket.ts
const response = await wsRequest<T>(action, payload, idempotencyKey);
```

Each request includes:
- **Action** — Operation name (e.g., `orders.create`, `payments.store`)
- **Payload** — Request data
- **Idempotency key** — Unique key preventing duplicate server-side processing

### Push Events

The server pushes real-time updates to all connected terminals:

| Event Category | Data | When Triggered |
|---------------|------|----------------|
| `orders.*` | Order summaries | Order created, updated, or closed |
| `tables.*` | Table state | Table status changes |
| `rooms.*` | Room configuration | Rooms added or removed |
| `printers.*` | Printer config | Printer settings changed |
| `menu.*` | Menu items | Menu updated (86'd, price changes) |
| `line_items.*` | Line item data | Items added, modified, or voided |
| `employees.*` | Employee data | Employee updated or deleted |
| `settings.*` | Configuration | Tax, CC, order entry settings changed |

Push events are handled by the subscription system in `src/stores/sync/sync.ws-subscriptions.ts`, which updates both the Zustand store and the SQLite cache simultaneously.

## Sync Queue

The sync queue enables offline operation by persisting mutations locally and replaying them when connectivity returns.

### `executeOrQueue()` Pattern

All server-bound mutations go through `executeOrQueue()` (`src/services/sync-queue.ts`):

```mermaid
flowchart TD
    A[Service calls executeOrQueue] --> B{WebSocket connected?}
    B -->|Yes| C[Send via wsRequest]
    C --> D{Success?}
    D -->|Yes| E[Return response]
    D -->|No| F{Permanent error?}
    F -->|Yes| G[Return error to caller]
    F -->|No| H[Queue in SQLite sync queue]
    B -->|No| H
    H --> I[Return optimistic success]
```

### Idempotency Keys

Every queued mutation gets a unique idempotency key:

```typescript
const key = `${action}:${btoa(payloadStr).slice(0, 32)}:${Date.now()}`;
```

When items are replayed from the queue, the server uses this key to detect and skip duplicates — ensuring exactly-once semantics.

### Error Classification

The sync queue distinguishes between errors that should be retried and those that are permanent:

**Permanent errors** (returned to caller, not queued):
- `Unique constraint` — Duplicate data
- `Foreign key constraint` — Missing referenced entity
- `not found` — Entity doesn't exist
- `Invalid` / `Validation` — Bad request data
- `already exists` — Duplicate creation
- Permission errors

**Transient errors** (queued for retry):
- Network timeouts
- Server 500 errors
- Connection drops mid-request

### Sync Worker (Rust)

The Rust sync worker (`src-tauri/src/sync/`) manages the replay queue:

1. WebSocket reconnects → sync worker is notified
2. Reads pending items from SQLite sync queue (ordered by timestamp)
3. Replays each item via WebSocket
4. Removes successfully replayed items
5. Discards items that fail with permanent errors

## SyncManager

The `SyncManager` class (`src/stores/SyncManager.ts`) orchestrates all synchronization between the three tiers.

### Responsibilities

1. **Hydrate from cache** — Load SQLite data into Zustand on startup
2. **Subscribe to push events** — Listen for real-time updates and update store + SQLite
3. **Full refresh on reconnect** — Refresh all entities from server when WebSocket reconnects
4. **Periodic refresh** — Full sync every 30 seconds while connected

### Full Sync Refresh

On reconnect (or every 30 seconds), the SyncManager refreshes all data:

```typescript
// src/stores/sync/sync.refresh.ts
await syncRooms(store);
await syncTables(store);
await syncOrders(store);
await syncMenu(store);
await syncPrinters(store);
await syncSettings(store);
await syncPaymentsToStore(store);
await syncEmployeePreferences(store);
await syncLinecuts(store);
await syncFunctionButtons(store);
await syncExpressOrderTypes(store);
```

Each sync function:
1. Fetches fresh data from the server via WebSocket request
2. Updates the Zustand store
3. Persists the data to SQLite cache

### Hydration Flow (Startup)

On app startup, before the WebSocket connects:

```mermaid
sequenceDiagram
    participant SM as SyncManager
    participant SQLite as SQLite Cache
    participant Store as Zustand Store
    participant WS as WebSocket

    SM->>SQLite: Read cached rooms
    SM->>Store: setRooms(cached)
    SM->>SQLite: Read cached tables
    SM->>Store: setTables(cached)
    SM->>SQLite: Read cached orders + line items
    SM->>Store: setOrders(cached)
    SM->>SQLite: Read cached menu data
    SM->>Store: setMenuData(cached)
    SM->>SQLite: Read cached settings
    SM->>Store: setSettings(cached)
    Note over SM: App is now usable with cached data
    SM->>WS: Subscribe to push events
    SM->>WS: Full refresh (if connected)
    Note over SM: Store is now fully current
```

### Refresh Triggers

| Trigger | Action |
|---------|--------|
| WebSocket reconnect | Full sync of all entities |
| 30-second timer | Full sync if connected |
| Push event received | Targeted update of specific entity |
| Menu change notification | Debounced menu refresh (1 second) |
| Employee update | Re-check permissions, possible logout |

## Hub Coordination

For multi-terminal environments, Nuclear uses a hub-based coordination protocol:

### How It Works

1. One terminal is designated as the **hub**
2. The hub maintains a **snapshot** of critical state (orders, tables)
3. When non-hub terminals lose server connectivity, they coordinate through the hub
4. The hub publishes commands to connected terminals via local network
5. On server reconnect, all terminals reconcile with the server (source of truth)

### Hub Operations

```typescript
// src/services/rust-bridge/hub.ts
await hubIsConnected();           // Check if hub is reachable
await hubPublishCommand(command); // Send command to all terminals via hub
```

### Split-Brain Prevention

The hub prevents **split-brain** scenarios where disconnected terminals make conflicting changes:

- Terminals check hub connectivity before allowing certain operations
- If both server and hub are unreachable, critical operations may be locked
- Manager-authorized **emergency unlock** overrides the lock for urgent situations

## Optimistic Updates

User actions update the UI immediately without waiting for server confirmation:

```mermaid
sequenceDiagram
    participant User
    participant UI as React UI
    participant Store as Zustand
    participant Service as Service Layer
    participant Server

    User->>UI: Tap "Add Item"
    UI->>Store: Add item to draft (instant)
    UI->>Service: executeOrQueue('orders.update', ...)
    Service->>Server: Send via WebSocket
    Note over UI: UI already shows the item
    Server-->>Service: Confirm (or push event)
    Service->>Store: Reconcile with server state
```

This keeps the UI responsive even on slow or intermittent connections.

## Database Reset

If the SQLite database becomes corrupted (detected by integrity check errors):

```typescript
await resetDatabase(); // Wipes SQLite and re-initializes
```

This triggers a fresh full sync from the server, rebuilding the entire local cache.

## Next Steps

- **[Order Lifecycle](/developer/order-lifecycle)** — Follow an order from creation through payment and close.
- **[State Management](/developer/state-management)** — Understand the Zustand store, slices, and the order draft hook.
