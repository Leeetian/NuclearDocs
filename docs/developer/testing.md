---
title: "Testing"
description: "Vitest setup, test patterns, mocking Tauri and Zustand, and running the test suite"
sidebar_position: 9
---

# Testing

Nuclear uses **Vitest** for unit and component testing, **Testing Library** for React component tests, and **happy-dom** as the DOM environment.

## Test Stack

| Tool | Purpose |
|------|---------|
| **Vitest** | Test runner, assertion library, mocking |
| **@testing-library/react** | React component rendering and queries |
| **@testing-library/user-event** | Simulating realistic user interactions |
| **@testing-library/jest-dom** | DOM-specific matchers (toBeVisible, toHaveTextContent, etc.) |
| **happy-dom** | Lightweight DOM implementation for Node.js |
| **@vitest/coverage-v8** | Code coverage via V8 engine |
| **@vitest/ui** | Browser-based test UI for visual debugging |

## Running Tests

```bash
# Run all tests in watch mode (re-runs on file changes)
npm test

# Run all tests once (CI mode)
npm run test:run

# Run with browser-based UI
npm run test:ui

# Run with coverage report
npm run test:coverage

# Run a specific test file
npx vitest run src/hooks/useOrderDraft.linecuts.test.ts

# Run tests matching a pattern
npx vitest run --testPathPattern="split"
```

## Test File Conventions

Test files are **co-located** with the code they test, using the `.test.ts` or `.test.tsx` suffix:

```
src/hooks/
├── useOrderDraft.linecuts.ts
├── useOrderDraft.linecuts.test.ts         # Tests for linecuts
├── useOrderDraft.pending-replay.ts
├── useOrderDraft.pending-replay.test.ts   # Tests for pending replay
├── useOrderDraft.requests.ts
├── useOrderDraft.requests.test.ts         # Tests for request builders
├── useOrderDraft.unsplit-local.ts
└── useOrderDraft.unsplit-local.test.ts    # Tests for unsplit logic

src/services/order/
├── merge-line-items.ts
├── merge-line-items.test.ts               # Tests for line item merging
├── pending-discount.ts
├── pending-discount.test.ts               # Tests for pending discounts
├── pending-split.ts
└── pending-split.test.ts                  # Tests for pending splits
```

Store-level tests live in the `test/` directory:

```
test/unit/stores/
├── sync.ws-handlers.employees.test.ts     # Employee WS handler tests
└── sync.refresh.test.ts                   # Sync refresh tests
```

## Mocking Patterns

### Mocking the Rust Bridge

Since tests run in Node.js (not the Tauri runtime), all Rust bridge calls must be mocked:

```typescript
import { vi } from 'vitest';

// Mock the entire rust-bridge module
vi.mock('@/services/rust-bridge', () => ({
  wsRequest: vi.fn(),
  wsIsConnected: vi.fn().mockResolvedValue(true),
  enqueueSyncItem: vi.fn(),
  initDatabase: vi.fn(),
  cacheOrderWithLineItems: vi.fn(),
  getOrderWithLineItemsLocal: vi.fn(),
  getAllOrders: vi.fn(),
  hubIsConnected: async () => false,
  hubPublishCommand: async () => ({ success: true, queued: true }),
  // ... other exports as needed
}));
```

For fine-grained control, use individual mock functions:

```typescript
const mockWsRequest = vi.fn();
const mockGetAllOrders = vi.fn();

vi.mock('@/services/rust-bridge', () => ({
  wsRequest: (...args: unknown[]) => mockWsRequest(...args),
  getAllOrders: (...args: unknown[]) => mockGetAllOrders(...args),
}));
```

### Mocking the Zustand Store

Reset store state between tests to prevent test pollution:

```typescript
import { useAppStore } from '@/stores';

beforeEach(() => {
  useAppStore.setState({
    orders: [],
    tables: [],
    currentUserPermissions: ['ACCESS_FOH'],
    // ... reset relevant slices
  });
});
```

Set up specific state for a test:

```typescript
useAppStore.setState({
  orders: [mockOrder],
  lineItemsByOrderId: {
    [mockOrder.id]: [mockLineItem],
  },
});
```

### Mocking Services

Mock individual service methods:

```typescript
vi.mock('@/services/order', () => ({
  OrdersService: {
    createOrder: vi.fn(),
    updateOrder: vi.fn(),
    getAllOpenOrders: vi.fn().mockResolvedValue([]),
  },
}));
```

### Mocking Auth and Storage

```typescript
vi.mock('@/services/storage', () => ({
  AuthStorage: {
    getUserData: vi.fn().mockResolvedValue({ employee: { id: 'emp-1' } }),
    saveRoleScopedPermissions: vi.fn(),
    saveLastKnownRoleId: vi.fn(),
  },
}));

vi.mock('@/services/auth/auth.events', () => ({
  requestLogout: vi.fn(),
}));
```

### Mock Data Factories

Shared mock data factories are available in `src/mocks/`:

```typescript
import { createMockOrder, createMockLineItem } from '@/mocks';

const order = createMockOrder({ table_id: 'table-1' });
const item = createMockLineItem({ name: 'Burger', price: 12.99 });
```

## Test Patterns

### Testing Pure Functions

Most business logic is in pure functions — converters, calculators, validators. These are the easiest to test:

```typescript
import { describe, it, expect } from 'vitest';
import { calculateTotal } from './useOrderDraft.totals';

describe('calculateTotal', () => {
  it('sums item prices with modifiers', () => {
    const items = [
      { price: 10.00, qty: 1, modifiers: [{ price: 2.00, qty: 1 }] },
      { price: 15.00, qty: 2, modifiers: [] },
    ];
    expect(calculateTotal(items)).toBe(42.00);
  });
});
```

### Testing Async Operations with Deferred Promises

For testing serialized or queued async operations, use the deferred promise pattern:

```typescript
function defer<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

async function flushPromises() {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

it('serializes rapid updates', async () => {
  const first = defer<void>();
  mockSomething.mockReturnValueOnce(first.promise);

  // Trigger two rapid calls
  handler.doSomething();
  handler.doSomething();

  // First call is in-flight, second is queued
  expect(mockSomething).toHaveBeenCalledTimes(1);

  first.resolve(undefined);
  await flushPromises();

  // Second call now executes
  expect(mockSomething).toHaveBeenCalledTimes(2);
});
```

### Testing Hooks

Use `renderHook` from Testing Library:

```typescript
import { renderHook, act } from '@testing-library/react';
import { useOrderDraft } from './useOrderDraft';

describe('useOrderDraft', () => {
  it('adds an item to the draft', () => {
    const { result } = renderHook(() => useOrderDraft());

    act(() => {
      result.current.addItem(mockMenuItem);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].name).toBe('Burger');
  });
});
```

### Testing Components

Use `render` from Testing Library:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';

describe('PINLogin', () => {
  it('accepts a 4-digit PIN', async () => {
    render(<PINLogin onLoginSuccess={mockCallback} />);

    fireEvent.click(screen.getByText('1'));
    fireEvent.click(screen.getByText('2'));
    fireEvent.click(screen.getByText('3'));
    fireEvent.click(screen.getByText('4'));

    expect(mockCallback).toHaveBeenCalled();
  });
});
```

### Testing WebSocket Handlers

For testing WS push event handlers (e.g., employee updates):

```typescript
it('logs out when current employee permissions change', async () => {
  const handlers = createEmployeesWsHandlers();

  handlers.handleEmployeesUpdated({
    payload: {
      employees: [{
        id: currentEmployeeId,
        permissions: ['ACCESS_FOH', 'MANAGE_SETTINGS'], // Changed!
      }],
    },
  } as never);

  await flushPromises();

  expect(mockRequestLogout).toHaveBeenCalledWith({
    reason: 'permissions_changed',
    message: 'Your permissions changed. Please log in again.',
  });
});
```

## Sync and Data Integrity Tests

### Open-Price Metadata Preservation

Nuclear includes tests ensuring that open-price metadata is correctly preserved during sync operations — when the server returns `null` for fields that the client has set:

```typescript
it('preserves open-price metadata when server payload uses null', async () => {
  // Server returns null for is_open_price
  // But local/SQLite cache has is_open_price: true
  // After sync, the true value should be preserved

  await syncOrders(store as any);

  const items = store.setAllLineItems.mock.calls[0]?.[0];
  expect(items['order-1'][0]?.is_open_price).toBe(true);
  expect(items['order-1'][0]?.open_price_manager_id).toBe('manager-existing');
});
```

## Validation Suite

Run the full validation suite before committing:

```bash
npm run validate
```

This executes:
1. `tsc --noEmit` — TypeScript type checking
2. `eslint src/` — Linting
3. `prettier --check` — Code formatting verification
4. `vitest run` — All tests

## Pre-Commit Hooks

Husky + lint-staged run automatically on every commit:

| File Type | Actions |
|-----------|---------|
| TypeScript / TSX | `eslint --fix` + `prettier --write` |
| JSON / CSS / Markdown | `prettier --write` |

## Coverage

Generate a coverage report:

```bash
npm run test:coverage
```

Coverage uses V8 and outputs to the terminal and as an HTML report.

## Next Steps

- **[Project Structure](/developer/project-structure)** — Understand where test files live in the codebase.
- **[Architecture](/developer/architecture)** — Review the high-level architecture and tech stack.
