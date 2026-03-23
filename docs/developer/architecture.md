---
title: "Architecture"
description: "Tech stack, three-tier data flow, offline-first design, and multi-terminal coordination"
sidebar_position: 1
---

# Architecture

Nuclear is a native cross-platform POS application built with web technologies and a Rust backend. This document covers the high-level architecture, design philosophy, and key technical decisions.

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **UI** | React 19 + TypeScript | Component-based reactive UI |
| **Styling** | Tailwind CSS 4 | Utility-first CSS framework |
| **State** | Zustand 5 | Lightweight global state management |
| **Animation** | Framer Motion | UI transitions and gesture handling |
| **Icons** | Lucide React | Consistent icon library |
| **Math** | Decimal.js + `pos-math` | Precise currency arithmetic (no floating-point errors) |
| **Native Shell** | Tauri 2 (Rust) | Desktop and Android app container |
| **Database** | SQLite + SQLCipher | Encrypted local persistence |
| **API Types** | openapi-fetch + openapi-typescript | Type-safe REST client from OpenAPI spec |
| **Real-time** | WebSocket (Rust-managed) | Bidirectional real-time communication |
| **Testing** | Vitest + Testing Library | Unit and component testing |
| **Bundler** | Vite 7 | Development server and production builds |

### Platform Support

| Platform | Distribution | Notes |
|----------|-------------|-------|
| **Windows** | MSI / NSIS installer | Windows 10+ |
| **macOS** | DMG | macOS 12+ |
| **Linux** | AppImage / deb | Major distributions |
| **Android** | APK (direct install) | Android 8.0+ tablets |

## Three-Tier Data Architecture

Nuclear uses a three-tier data flow pattern. Each tier serves a distinct purpose and enables offline-first operation:

```mermaid
graph TD
    A[Cloud Server] -->|WebSocket push events| B[Zustand Store]
    B -->|Hydrate on startup| C[Encrypted SQLite]
    C -->|Hydrate on startup| B
    B -->|Read| D[React Components]
    D -->|User actions| E[Services Layer]
    E -->|WebSocket request| A
    E -->|Queue if offline| F[Sync Queue in SQLite]
    F -->|Replay on reconnect| A
```

### Tier 1: Zustand Store (In-Memory)

The **single source of truth for the UI**. All React components read from the Zustand store. It holds:

- Rooms, tables, orders, line items
- Menu profiles, categories, items, modifier groups
- Printers and terminal-to-printer assignments
- Settings (tax rates, credit card config, chip reader config)
- Payments, permissions, linecut reasons
- Employee preferences (theme, layout)
- Express order types, function button layouts
- Sync status and progress indicators

### Tier 2: SQLite (Local Persistence)

An **encrypted SQLite database** (SQLCipher) managed by the Rust backend:

- **Startup cache** — The store hydrates from SQLite before the WebSocket connects, making the app immediately usable
- **Offline persistence** — All entity state survives app restarts and crashes
- **Sync queue** — Pending mutations are stored with idempotency keys for reliable replay
- **Hub snapshot** — Multi-terminal coordination state for split-brain prevention

### Tier 3: Server (Cloud)

The cloud backend communicates via **WebSocket** for real-time data:

- **Push events** — Server pushes entity changes to all connected terminals instantly
- **Request/response** — Client sends actions and receives typed responses
- **Full sync** — On reconnect, the client performs a comprehensive refresh of all entity types

## Offline-First Design

Nuclear is designed to be **fully functional without internet**:

1. **Optimistic local updates** — User actions update the Zustand store immediately
2. **Sync queue** — All server-bound mutations are persisted to SQLite with idempotency keys
3. **Automatic replay** — The Rust sync worker replays queued items when connectivity returns
4. **Idempotency** — Every mutation carries a unique key so replayed items don't create duplicates
5. **Server authority** — The server is the source of truth; local state is reconciled on full sync

### Offline Capability Matrix

| Feature | Works Offline | Notes |
|---------|:------------:|-------|
| View existing orders | Yes | Served from SQLite cache |
| Create new orders | Yes | Queued for sync |
| Add items to orders | Yes | Optimistic local update |
| Cash payments | Yes | Queued for sync |
| Credit card payments | Partial | Store-and-forward queues transactions offline for later processing |
| Kitchen printing | Yes | Direct local network communication |
| Menu browsing | Yes | Fully cached locally |
| PIN login | Yes | Employee data cached locally |
| Gift card payments | No | Requires balance lookup from server |

## Multi-Terminal Coordination

Nuclear supports multiple terminals operating simultaneously with a **hub-based architecture**:

### Hub Model

- One terminal acts as the **hub** (typically the primary register)
- Other terminals connect to the hub for coordination
- The hub prevents **split-brain conflicts** when terminals temporarily lose server connectivity

### Coordination Features

- **Hub sync** (`useHubSync`) — Terminals sync state through the hub when the server is unreachable
- **Coordination status** (`useCoordinationStatus`) — UI shows coordination state to the user
- **Emergency unlock** — Manager-authorized override when connectivity issues cause a lock
- **Hub snapshot** — Local SQLite stores coordination state for crash recovery
- **Split resolution engine** — Rust-based conflict resolver (1468+ lines) that handles concurrent split/payment conflicts across terminals
- **TLS communication** — Hub-to-terminal communication secured with OpenSSL/TLS
- **Connectivity plugin** — Android-specific network state detection for reliable online/offline transitions

```mermaid
graph TD
    S[Cloud Server] <-->|WebSocket| H[Hub Terminal]
    S <-->|WebSocket| T1[Terminal 2]
    S <-->|WebSocket| T2[Terminal 3]
    H <-->|Local Network| T1
    H <-->|Local Network| T2
```

## Application Initialization Flow

On startup, Nuclear follows a carefully ordered initialization sequence:

```mermaid
sequenceDiagram
    participant App
    participant Store as Tauri Store
    participant Config as AppConfig
    participant Rust as Rust Backend
    participant WS as WebSocket
    participant Sync as SyncManager

    App->>Store: Initialize Tauri secure storage
    App->>Config: Load restaurant config
    App->>Rust: initRustBackend()
    Rust->>Rust: Init SQLite (SQLCipher)
    Rust->>Rust: Init WebSocket client
    Rust->>Rust: Init sync worker
    App->>WS: Connect with terminal JWT
    App->>Sync: Start SyncManager
    Sync->>Sync: Hydrate store from SQLite
    Sync->>Sync: Subscribe to WS push events
    Sync->>WS: Full refresh (if connected)
    App->>App: Start kitchen hold scheduler
    App->>App: Initialize hub coordination
    App->>App: Show PIN login screen
```

## Security

| Mechanism | Purpose |
|-----------|---------|
| **SQLCipher encryption** | All local data encrypted at rest |
| **Terminal JWT** | Each terminal has its own authentication token |
| **Employee PIN** | Individual employee authentication with role selection |
| **50+ permissions** | Granular role-based access control (ACCESS_FOH, MANAGE_SETTINGS, etc.) |
| **Secure storage** | Sensitive data stored via Tauri's secure storage API |
| **Sentry integration** | Runtime error tracking with terminal and employee context |
| **Manager authorization** | Sensitive operations require manager PIN override |

## Auto-Updates

Nuclear supports over-the-air updates on both desktop and Android:

- **Desktop** — Tauri's built-in update mechanism checks for and applies updates
- **Android** — APK-based OTA updates with version management
- **Version tracking** — Current version displayed in the app, managed via the admin panel

## Next Steps

- **[Project Structure](/developer/project-structure)** — Explore the directory layout and code organization conventions.
- **[Data Flow](/developer/data-flow)** — Deep dive into WebSocket communication, sync queue, and data synchronization.
