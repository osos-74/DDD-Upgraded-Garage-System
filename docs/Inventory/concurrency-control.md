# Inventory Concurrency Control

## 1. The Problem

While implementing inventory reservations, I encountered a concurrency problem: **two requests attempting to reserve the same inventory simultaneously.**

Consider a stock balance with 10 available units. Two customers independently request 7 units.

Without concurrency control, both requests might read the same available quantity and approve their reservations, resulting in 14 units being allocated from only 10 available units.

This exposed two problems:

### 1.1 Lost Updates

A lost update occurs when concurrent transactions modify the same data based on an outdated version.

For example, both transactions read `reserved = 0`, then independently calculate `reserved = 7`. Both save the result, leaving the database with 7 instead of the expected 14.

### 1.2 Overselling

Overselling occurs when the system accepts more reservations than the available inventory can satisfy.

Both requests validate against the same initial stock balance, without accounting for the other transaction's allocation.

### 1.3 Why Read-Modify-Save Is Unsafe

An ordinary read-modify-save operation is not automatically atomic:

```typescript
const stock = await stockRepository.find(...);

stock.reserve(quantity);

await stockRepository.save(stock);
```

Another transaction can read and modify the same stock between the initial read and final save.

Even wrapping these operations in a transaction under PostgreSQL's default `READ COMMITTED` isolation level does not automatically prevent this race condition.

## 2. Two Concurrency Strategies

The system uses different concurrency strategies depending on the operation:

| Operation | Strategy | Isolation Level |
|---|---|---|
| Create Reservation | Pessimistic Locking | READ COMMITTED |
| Cancel Reservation | Optimistic Concurrency | REPEATABLE READ |

The choice is based on the different consistency requirements of each operation.

## 3. Reservation Creation: Pessimistic Locking

Creating a reservation involves competing requests attempting to allocate the same limited inventory.

I chose pessimistic locking to serialize modifications to the same stock rows.

### 3.1 SELECT FOR UPDATE

PostgreSQL provides row-level locking through `SELECT ... FOR UPDATE`.

In TypeORM, the implementation uses:

```typescript
async findForUpdate(
  productId: string,
  locationId: string,
): Promise<Stock | null> {
  const record = await this.repository
    .createQueryBuilder("stock")
    .setLock("pessimistic_write")
    .where("stock.productId = :productId", {
      productId,
    })
    .andWhere("stock.locationId = :locationId", {
      locationId,
    })
    .getOne();

  return record ? this.toDomain(record) : null;
}
```

The query acquires a write lock on the selected stock row.

If another transaction requests the same lock, it waits until the first transaction commits or rolls back.

The second transaction then reads the updated stock state rather than proceeding with the old available quantity.

### 3.2 Execution Flow

```text
Transaction A                 Transaction B
     |                              |
     v                              v
Lock Stock A                   Request Stock A
     |                              |
Read Current Stock                  |
     |                              |
Reserve Quantity                    |
     |                              |
Save Stock                          |
     |                              |
COMMIT                              |
                                    v
                              Acquire Lock
                                    |
                              Read Updated Stock
                                    |
                              Validate Availability
                                    |
                              Reject if Insufficient
```

The lock protects the read-modify-save operation until the transaction finishes.

### 3.3 Transaction Boundaries

Creating a reservation involves multiple aggregates:

- Stock aggregates.
- Reservation aggregate.
- ReservationLines.

All changes must be atomic.

```text
BEGIN
  |
Lock relevant Stock rows
  |
Read current balances
  |
Validate availability
  |
Execute Stock.reserve()
  |
Persist Stock changes
  |
Create Reservation and Lines
  |
COMMIT
```

If any operation fails, the transaction rolls back.

A Unit of Work coordinates the operation, ensuring that stock updates and reservation persistence share the same database transaction.

### 3.4 Deadlock Considerations

Pessimistic locking introduces the possibility of deadlocks.

For example:

```text
Transaction A              Transaction B
     |                          |
Lock Stock A               Lock Stock B
     |                          |
Wait for Stock B           Wait for Stock A
     |                          |
     +------ DEADLOCK ----------+
```

PostgreSQL detects deadlocks and aborts one transaction.

To reduce this risk:

- Acquire multiple stock locks in a consistent order.
- Sort by product ID and location ID.
- Keep transactions short.
- Avoid external API calls while holding locks.
- Handle deadlock errors and retry when appropriate.

## 4. Reservation Cancellation: Optimistic Concurrency

Cancellation uses a different strategy: PostgreSQL `REPEATABLE READ` isolation.

Unlike reservation creation, cancellation does not explicitly lock the reservation before reading it.

The goal is to detect conflicting modifications rather than making every competing request wait for an explicit lock.

### 4.1 Why REPEATABLE READ?

Under PostgreSQL `REPEATABLE READ`, a transaction operates using a consistent snapshot.

If two cancellation requests read the same reservation and attempt conflicting updates, PostgreSQL detects the concurrent modification and can abort one transaction with a serialization failure.

This prevents a transaction from silently overwriting a concurrent change based on stale data.

### 4.2 Transaction Boundaries

Cancellation affects multiple records:

- Reservation status.
- ReservationLines.
- Associated Stock aggregates.

All changes execute inside one transaction:

```text
BEGIN (REPEATABLE READ)
  |
Load Reservation
  |
Execute Reservation.cancel()
  |
Update Reservation
  |
Release Remaining Stock Quantities
  |
COMMIT
```

If a serialization failure or another operation error occurs, the entire transaction rolls back.

This prevents the reservation from being cancelled without releasing its corresponding stock, or stock from being released without successfully cancelling the reservation.

## 5. Isolation-Level Implications

The two operations use different isolation levels for different reasons.

### READ COMMITTED — Reservation Creation

- PostgreSQL's default isolation level.
- Each statement sees a committed snapshot.
- Explicit `SELECT FOR UPDATE` protects the stock rows.
- Competing transactions wait for conflicting row locks.
- After acquiring the lock, a waiting transaction can operate on the updated row.

### REPEATABLE READ — Reservation Cancellation

- Maintains a consistent transaction snapshot.
- Detects conflicting concurrent updates to rows being modified.
- Can abort a transaction with a serialization failure.
- Requires appropriate error handling and potentially retrying the entire transaction.

**Why not use SERIALIZABLE everywhere?**

The current design addresses specific concurrency problems with targeted mechanisms rather than imposing the strongest isolation level on every operation.

Pessimistic locking is appropriate for competing inventory allocations, while optimistic concurrency is suitable for detecting conflicting cancellation operations.

Note that PostgreSQL REPEATABLE READ is based on snapshot isolation; it does not guarantee protection against every possible serialization anomaly.

## 6. Limitations and Considerations

The current approach has some trade-offs:

- Pessimistic locking can block competing requests.
- Long-running transactions reduce concurrency.
- Incorrect lock ordering can cause deadlocks.
- REPEATABLE READ can produce serialization failures.
- Transactions must be retried carefully when necessary.
- Missing stock rows require additional protection through unique constraints and safe insert operations.

Both strategies also depend on all relevant inventory modifications following the same consistency rules.

## 7. Conclusion

The inventory implementation uses two complementary concurrency strategies:

**Reservation Creation**
- `READ COMMITTED`
- Pessimistic row locking.
- `SELECT FOR UPDATE`.
- Serializes competing stock allocations.

**Reservation Cancellation**
- `REPEATABLE READ`.
- Optimistic conflict detection.
- Detects concurrent modifications through transaction-level snapshot isolation.

Both operations use database transactions to guarantee atomicity across Stock and Reservation aggregates.

The key lesson is that concurrency control should be selected according to the business operation and the specific consistency problem being solved, rather than applying one strategy indiscriminately throughout the system.
