# Synchronous Application Events in a Modular Monolith

## Purpose

This document records an architectural experiment in the Upgraded Garage Management System: using **synchronous application-event choreography** for communication between modules while keeping participating database operations inside one transaction.

The experiment is intentionally compared with the existing explicit-orchestration approach. It is not a claim that event choreography is universally better, nor does it replace the explicit workflow.

## Scenario

When a customer approves a quotation, the Quotation module knows which spare parts are required. The Inventory module owns stock availability and reservation rules.

The experiment explores two ways to coordinate this business operation:

1. **Explicit orchestration** — an application workflow calls the Quotation and Inventory module APIs in a known sequence.
2. **Synchronous event choreography** — the quotation approval use case publishes a `QuotationApproved` application event; registered subscribers react before the publishing use case and its transaction complete.

The event-driven path uses a separate command/handler so the two approaches can coexist and be compared independently.

## What “synchronous” means here

The publisher does not merely enqueue a message and return. It invokes the registered subscribers and awaits their completion.

The intended execution shape is:

```text
ApproveQuotationViaEvents command
            |
            v
   TransactionRunner.execute(...)
            |
            +---- Load and approve quotation
            |
            +---- Save quotation (uncommitted)
            |
            +---- Publish QuotationApproved
                        |
                        +---- Inventory subscriber
                        |        |
                        |        +---- Reserve required stock
                        |
                        +---- Other synchronous subscribers
            |
            v
    All subscribers completed?
          /          \\
        yes           no
         |             |
         v             v
    Commit          Throw error
                       |
                       v
                    Rollback
```

The diagram describes the intended control flow. It does not imply that external side effects such as an email can be undone by a database rollback.

## Responsibilities and boundaries

### Quotation module

- Owns the quotation aggregate and the approval business operation.
- Extracts the part requirements from the quotation.
- Publishes an application-level fact using a public event contract.
- Does not choose an Inventory location or implement stock-allocation rules.

The event payload should contain information the publisher owns and can truthfully state, such as the quotation identifier and required product/quantity pairs. Inventory-specific allocation decisions belong to Inventory.

### Application event publisher

- Accepts an application event.
- Dispatches it to the registered subscribers for that event.
- Awaits subscriber completion.
- Propagates subscriber failures to the caller so the surrounding use case can fail.

The event emitter is a dispatch mechanism. **It is not the transaction manager.**

### Inventory subscriber

- Subscribes to the quotation-approved event.
- Translates the public event data into an Inventory-owned request.
- Uses Inventory's own application/domain rules to reserve stock.
- Must participate in the ambient transaction when the operation is intended to be atomic with quotation approval.

### Transaction infrastructure

- Owns the database transaction boundary.
- Makes the transaction-bound TypeORM `EntityManager` available to participating repositories through the application's transaction context (implemented with `AsyncLocalStorage`).
- Commits only after the use-case callback and awaited subscribers complete successfully.
- Rolls back when an error escapes the callback.

Repositories must use the ambient transaction manager when one is present. A repository that silently opens and commits an independent transaction breaks the shared-transaction guarantee.

## Transactional requirements

For the database work to be atomic, all of the following must hold:

1. The quotation save occurs inside the transaction runner callback.
2. Event publication occurs before that callback returns.
3. The publisher awaits every relevant subscriber before returning.
4. Subscriber database operations use the same transaction-bound EntityManager/connection.
5. A subscriber failure is propagated out of the callback.
6. No participating repository commits an independent transaction.

If any condition is missing, the application must not claim that the operations are atomic.

### Why await all subscribers?

A publisher that starts subscriber promises and returns before they settle can allow the transaction callback to finish while subscriber work is still running.

The publisher therefore needs to await all subscriber promises. One possible policy is to use `Promise.allSettled`, inspect the results after all listeners settle, and then throw an aggregate error if one or more failed.

This does not cancel JavaScript work. It ensures the publisher does not report completion while subscriber promises are still pending. Database rollback only reverses uncommitted work performed on the same transaction; it cannot undo work committed elsewhere or external side effects.

## Failure and rollback verification

A useful manual failure-injection experiment is:

1. Start with a quotation in a state that can be approved and known inventory balances.
2. Run the event-driven approval command.
3. Let the quotation repository save execute inside the transaction.
4. Let the Inventory subscriber attempt its reservation.
5. Deliberately throw an error from a synchronous subscriber before the transaction callback completes.
6. Inspect the database after the command fails.

Expected database state **if the shared transaction is correctly wired**:

- The quotation remains in its pre-approval state.
- No reservation created by the failed operation remains.
- Stock balances and reservation counters remain unchanged.

This document describes the verification procedure and expected outcome. A successful rollback must only be claimed after the experiment has actually been run and the database state inspected. No test result is asserted here.

## Comparison with explicit orchestration

| Concern | Explicit orchestration | Synchronous event choreography |
|---|---|---|
| Control flow | Centralized and visible | Distributed across subscribers |
| Module knowledge | Orchestrator calls module APIs | Publisher depends on event contract; subscribers register independently |
| Adding a reaction | Usually changes the orchestrator | Can add a subscriber without changing the publisher |
| Discoverability | Usually straightforward | Requires tracing event subscriptions |
| Ordering | Expressed directly in the workflow | Must be deliberately designed if order matters |
| Failure handling | Centralized at the workflow | Subscriber failures must propagate consistently |
| Transaction participation | Explicitly coordinated | Every subscriber/repository must join the ambient transaction |

## Benefits

- **Reduced direct coupling:** the publisher does not need to know every subscriber.
- **Extensibility:** additional in-process reactions can be registered without adding direct calls to the publisher.
- **Event-oriented language:** the publisher announces a fact rather than naming every reaction.
- **Architectural comparison:** keeping the event-driven command separate makes it possible to compare choreography with orchestration using the same business scenario.

## Costs and risks

- **Hidden control flow:** a single publication can trigger several operations in other modules.
- **Harder debugging:** diagnosing a failure requires tracing registration, event names, subscribers, and transaction participation.
- **Ordering ambiguity:** subscribers should not rely on incidental registration order. If one operation must precede another, model that dependency explicitly.
- **Transaction duration:** synchronous subscribers extend the time the transaction remains open and can increase lock duration and contention.
- **Fragile atomicity conventions:** one subscriber using an independent transaction can invalidate the all-or-nothing guarantee.
- **External side effects:** email, HTTP calls, and other effects cannot be rolled back by PostgreSQL. These usually need a separate asynchronous/outbox-based design.

## When to choose which approach

Use **explicit orchestration** when a business operation has mandatory steps, important ordering, or a clear process owner. If inventory reservation is a precondition for completing quotation approval, making that dependency explicit is often easier to understand and maintain.

Use **synchronous application events** when modules need to react to an application fact and the publisher should not coordinate every reaction, provided the execution and transaction semantics are deliberately defined.

Use **asynchronous messaging** for work that should happen independently after the transaction, especially external side effects. That introduces different concerns—delivery guarantees, retries, idempotency, eventual consistency, and often an outbox pattern.

## Design position

This experiment is not intended to replace orchestration with events everywhere.

A useful distinction is:

- A **command** asks a component to perform an operation.
- An **event** communicates that something has happened.

If Inventory reservation is mandatory for quotation approval to complete, it may be more accurately represented as an explicit workflow step than as an optional reaction to a completed approval fact.

The right choice depends on business semantics, not on whether an event bus is available.

## Implementation checklist

Before treating this approach as production-ready, verify:

- [ ] The event-driven approval command is distinct from the explicit-orchestration command.
- [ ] The event contract is public and does not expose another module's internal entities.
- [ ] Subscribers are registered as Nest providers and their event handlers are discovered.
- [ ] The publisher waits for subscriber completion and propagates failures.
- [ ] The transaction runner encloses both quotation persistence and event publication.
- [ ] Every participating repository uses the ambient transaction manager.
- [ ] Failure injection confirms rollback by inspecting persisted database state.
- [ ] Subscriber ordering is not accidental.
- [ ] External side effects are not treated as transactionally reversible.
- [ ] Subscribers are designed to be safe against duplicate invocation if the dispatch mechanism or surrounding use case can retry.

## Scope

This is an **in-process, synchronous application-event** experiment in a modular monolith. It is not a message-broker integration and does not provide cross-service delivery guarantees.

The codebase and its wiring may evolve. Consult the implementation for the current source of truth; this document explains the architectural intent and the conditions required for its transactional claims.
