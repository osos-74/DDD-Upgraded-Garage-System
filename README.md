# Upgraded Garage Management System

A backend garage management system built with **NestJS, TypeScript, PostgreSQL, and TypeORM**, designed around modular architecture and Domain-Driven Design (DDD) principles.

The project is an engineering playground for exploring domain modeling, database consistency, transaction management, concurrency control, and modular application design beyond basic CRUD operations.

## Overview

The system models the lifecycle of vehicle maintenance:

1. **Vehicle inspection:** Identify required repairs, labor, and spare parts.
2. **Quotation generation:** Prepare estimated labor and parts costs for customer approval.
3. **Customer approval:** The customer accepts or rejects the proposed work.
4. **Job order assignment:** Assign a technician to carry out approved work.
5. **Repair execution:** Track actual parts consumption against the approved work.
6. **Additional repair requirements:** Record newly discovered issues and request approval for additional work.
7. **Inventory management:** Manage stock, reservations, and availability for repair operations.

The long-term goal is to maintain consistency between quotations, job orders, inventory reservations, and actual parts consumption.

## Tech Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend framework |
| TypeScript | Application development |
| PostgreSQL | Relational database |
| TypeORM | Database persistence and transaction management |
| Docker | Local database environment |
| NestJS CQRS | Command and query separation |

## Architecture

The application follows a **Modular Monolith** architecture, with modules organized around business capabilities.

The design takes inspiration from Domain-Driven Design (DDD), emphasizing:

- Separation of business logic from infrastructure concerns.
- Explicit domain models and business invariants.
- Clear module boundaries.
- Dependency inversion through interfaces and ports.
- Application use cases responsible for coordinating domain operations.

## Modules

| Module | Responsibility |
|---|---|
| Inventory | Stock management, reservations, and stock allocation |
| Quotation | Creating and managing customer quotations |
| Catalog | Managing parts and product information |
| Additional modules | Garage operations and supporting business capabilities |

## Engineering Highlights

### Concurrency control

Exploring concurrent operations on shared inventory resources and preventing race conditions.

Topics include:

- Lost updates.
- Pessimistic locking (`SELECT FOR UPDATE`).
- Transaction isolation levels.
- Concurrent reservation requests.
- Deadlock considerations.

### Transaction management

Maintaining consistency across operations involving multiple domain entities and database records.

Topics include:

- ACID properties.
- Transaction boundaries.
- Atomic multi-entity operations.
- Unit of Work.
- Database consistency constraints.

### Domain modeling

Representing business rules explicitly in domain entities rather than scattering them throughout application services.

Topics include:

- Domain invariants.
- Encapsulation of business operations.
- Rich domain models.
- Domain entities and value objects.
- Separation of domain and persistence models.

### Architectural design

Exploring patterns that improve maintainability and separation of concerns.

Topics include:

- Modular monolith architecture.
- Domain-Driven Design.
- CQRS.
- Repository pattern.
- Dependency inversion.
- Explicit workflow orchestration vs. synchronous application-event choreography.

## Architecture Notes

The project includes an architectural experiment comparing two ways for modules to coordinate quotation approval and inventory reservation:

- **Explicit orchestration:** an application workflow directly coordinates the required module operations.
- **Synchronous application events:** quotation approval publishes an in-process event and subscribers complete their work before the surrounding use case finishes.

The event-driven approach is designed to reuse the shared transaction infrastructure. For database atomicity, every participating repository must use the same transaction-bound EntityManager, and subscriber failures must propagate before the transaction commits.

The implementation, transactional requirements, trade-offs, and rollback-verification procedure are documented here:

[ Synchronous Application Events in a Modular Monolith ](docs/architecture/synchronous-application-events.md)

> The documentation describes the intended transaction guarantees and a manual failure-injection procedure. Do not treat rollback as verified until the failure experiment has been run and persisted database state inspected.
