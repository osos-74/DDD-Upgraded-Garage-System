# Inventory Domain Model

## 1. Introduction

The Inventory domain manages spare-part availability across garage locations, reservations, and stock consumption.

Its responsibilities include:
- Tracking stock per product and location.
- Reserving available stock for repair operations.
- Allocating reservations across multiple locations.
- Releasing unused reservations.
- Tracking actual stock consumption.
- Maintaining consistency across inventory operations.

## 2. Core Domain Models

### 2.1 Stock

`Stock` represents the inventory balance of a specific product at a specific location.

A product can have multiple Stock instances across different locations.

**Tracked quantities:**
- `onHand`: Physical quantity available at the location.
- `reserved`: Quantity currently committed to reservations.
- `available`: Derived quantity (`onHand - reserved`).

**Domain operations:**
- `restock(quantity)`
- `reserve(quantity)`
- Release reserved quantity.
- Consume reserved quantity.

**Invariants:**
- On-hand quantity cannot be negative.
- Reserved quantity cannot be negative.
- Reserved quantity cannot exceed on-hand quantity.
- Reservations cannot exceed available stock.

### 2.2 Reservation

`Reservation` represents an allocation of inventory for a particular business operation, such as a garage repair.

A reservation can allocate stock across multiple locations.

**Responsibilities:**
- Own its reservation lines.
- Manage its lifecycle.
- Track remaining quantities.
- Coordinate cancellation and consumption.

**Lifecycle:**

| Status | Meaning |
|---|---|
| ACTIVE | Reservation is holding stock |
| CANCELLED | Remaining reserved quantities are released |
| CONSUMED | All reserved quantities have been consumed |

Partial consumption must be supported: consuming some reserved stock does not necessarily complete the reservation.

Cancellation releases only the remaining reserved quantities.

### 2.3 ReservationLine

`ReservationLine` represents an individual allocation within a reservation.

It identifies:
- Product.
- Stock location.
- Allocated quantity.
- Remaining and consumed quantities, where tracked.

For example, a reservation requiring three brake pads might allocate two from Warehouse A and one from Warehouse B.

ReservationLine represents a meaningful business allocation, not merely a database relationship.

## 3. Quantity Value Object

`Quantity` replaces primitive numbers when representing inventory amounts.

It centralizes quantity-related validation and operations.

Example:

```typescript
const quantity = Quantity.create(5);

quantity.add(otherQuantity);
quantity.subtract(otherQuantity);
quantity.isGreaterThan(otherQuantity);
quantity.isEqualTo(otherQuantity);
```

**Why introduce it?**
- Prevent invalid quantities.
- Centralize arithmetic rules.
- Avoid repeated validation.
- Make domain operations more expressive.
- Provide a foundation for future unit-of-measure support.

Quantity represents an amount, not money. Monetary calculations should use a separate Money value object.

## 4. Domain Invariants

The Inventory domain must preserve the following rules:

| Invariant | Description |
|---|---|
| Non-negative stock | Physical stock cannot be negative |
| Valid reservations | Reserved quantity cannot exceed on-hand quantity |
| Non-negative reservations | Reserved quantity cannot be negative |
| Valid allocations | Each line identifies a valid product/location allocation |
| Valid quantities | Operations must receive valid quantities |
| Cancellation consistency | Only remaining reserved quantities are released |
| Consumption consistency | Consumption decreases both on-hand and reserved quantities |
| No double consumption | The same reserved quantity cannot be consumed twice |

These rules are enforced through domain behavior, with database constraints and transactions providing additional consistency guarantees.

## 5. Aggregate Boundaries

### Stock Aggregate

**Aggregate Root:** `Stock`

Maintains the consistency of inventory balances for one product at one location.

All modifications to on-hand and reserved quantities must respect Stock invariants.

### Reservation Aggregate

**Aggregate Root:** `Reservation`

Owns its collection of ReservationLines and controls their lifecycle.

ReservationLines should not be modified independently in ways that bypass Reservation business rules.

### Cross-Aggregate Operations

Creating a reservation involves multiple aggregates:

1. Identify the required stock allocations.
2. Load the corresponding Stock aggregates.
3. Reserve the required quantities.
4. Create the Reservation and its lines.
5. Persist all changes atomically.

The application coordinates this operation through a Unit of Work.

Aggregate boundaries define domain consistency, while database transactions can span multiple aggregates when a business operation requires atomic updates.

## 6. Concurrency and Persistence Consistency

Concurrent reservations can cause race conditions if multiple requests read the same available stock before modifying it.

The persistence layer protects these operations through:

- PostgreSQL transactions.
- Pessimistic row locking (`SELECT ... FOR UPDATE`).
- Transaction isolation levels.
- Atomic multi-aggregate persistence.
- Database constraints.
- Consistent lock ordering to reduce deadlock risks.

The domain enforces business rules independently of the persistence strategy. Infrastructure ensures those rules remain valid under concurrent execution.

## 7. Planned Domain Extensions

The following models are design directions and are not yet implemented.

### 7.1 Batch

The current Stock model tracks aggregate quantities per product and location but does not preserve individual purchasing batches.

A planned `Batch` model will track:
- Batch identity.
- Product and location.
- Originally received quantity.
- Remaining quantity.
- Acquisition cost.
- Purchase or receipt reference.

This will provide inventory traceability and the foundation for more advanced cost evaluation.

### 7.2 Inventory Cost Evaluation

When the same product is purchased at different prices, the system needs a policy for determining the cost of consumed inventory.

Planned valuation strategies include:

**FIFO (First In, First Out)**

The oldest inventory batches are considered consumed first.

**LIFO (Last In, First Out)**

The newest inventory batches are considered consumed first.

**Weighted Average Cost**

The average unit cost is calculated using the quantities and acquisition costs of inventory.

\[
AverageCost =
\frac{\sum(Quantity \times UnitCost)}
{\sum Quantity}
\]

These are alternative valuation policies. They should be implemented behind a common cost-evaluation abstraction rather than coupling Stock to a specific strategy.

Physical batch picking and accounting valuation should also remain separate concerns.

## 8. Future Direction

Planned improvements include:
- Batch-level inventory tracking.
- Inventory valuation strategies.
- Cost tracking for consumed parts.
- Purchase and receiving workflows.
- Detailed stock movement history.
- Integration with job orders and repair operations.

The long-term goal is to evolve from simple stock balance management into an inventory domain that understands not only how much stock exists, but also where it came from, what it cost, and how it is consumed.
