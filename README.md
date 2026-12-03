# Upgraded Garage Management System

A backend garage management system built with **NestJS, TypeScript, PostgreSQL, and TypeORM**, designed around modular architecture and Domain-Driven Design (DDD) principles.

The project serves as an exploration of backend engineering concepts, with particular emphasis on domain modeling, database consistency, transaction management, and concurrency control.

## Overview

The Upgraded Garage Management System is a backend application designed to manage the complete lifecycle of a vehicle's maintenance, from initial inspection to repair completion.

The system models the following workflow:

1. **Vehicle Inspection:** A customer brings a vehicle to the garage for inspection. The garage inspects the vehicle, identifies required repairs, and determines the necessary labor and spare parts.

2. **Quotation Generation:** Based on the inspection, the system generates a quotation containing the estimated labor costs and required repair parts, along with their respective costs. The quotation is presented to the customer for approval.

3. **Customer Approval:** The customer reviews the quotation and decides whether to approve the proposed repairs.

4. **Job Order Assignment:** Once the quotation is approved, a job order is created, and a technician is assigned to carry out the approved work.

5. **Repair Execution and Parts Consumption:** During the repair process, the technician consumes the required spare parts through the job order, allowing the system to track actual inventory consumption against the approved work.

6. **Additional Repair Requirements:** If the technician or engineer discovers additional problems during the repair, the engineer can modify the job order by adding or removing required repair parts. Any additional costs resulting from these changes are reflected in an updated quotation or approval request.

7. **Customer Notification and Approval:** When additional parts or repairs are proposed, the system notifies the customer and requests approval before proceeding with the additional work.

8. **Inventory Purchase and Reservation:** Customers can purchase required parts through the inventory workflow and reserve available parts for their repair. The inventory system manages stock availability and reservations to support the repair process.

The system aims to maintain consistency between quotations, job orders, inventory reservations, and actual parts consumption, ensuring that business operations remain traceable throughout the vehicle's maintenance lifecycle.
Beyond its functional requirements, the project is also an engineering playground for exploring architectural patterns and solving backend problems that go beyond basic CRUD operations.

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

The application follows a **Modular Monolith** architecture, with modules organized around business capabilities rather than technical layers alone.

The design takes inspiration from Domain-Driven Design (DDD), emphasizing:

- Separation of business logic from infrastructure concerns.
- Explicit domain models and business invariants.
- Clear module boundaries.
- Dependency inversion through interfaces and ports.
- Application use cases responsible for orchestrating domain operations.

The goal is to maintain a system that is modular, testable, and capable of evolving without introducing unnecessary coupling.

## Modules

The system is organized into business modules, each responsible for a specific domain.

| Module | Responsibility |
|---|---|
| Inventory | Stock management, reservations, and stock allocation |
| Quotation | Creating and managing customer quotations |
| Catalog | Managing parts and product information |
| Additional modules | Garage operations and supporting business capabilities |

*Module responsibilities and implementation details are documented separately.*

Engineering Highlights
This project focuses on exploring and implementing backend engineering concepts, particularly those involving data consistency and business rules.
1. Concurrency Control
Exploring concurrent operations on shared inventory resources and preventing race conditions.

Topics include:
- Lost updates.
- Pessimistic locking (SELECT FOR UPDATE).
- Transaction isolation levels.
- Concurrent reservation requests.
- Deadlock considerations.
2. Transaction Management
Maintaining consistency across operations that involve multiple domain entities and database records.

Topics include:
- ACID properties.
- Transaction boundaries.
- Atomic multi-entity operations.
- Unit of Work pattern.
- Database consistency constraints.
3. Domain Modeling
Representing business rules explicitly in domain entities rather than scattering them throughout application services.

Topics include:
- Domain invariants.
- Encapsulation of business operations.
- Rich domain models.
- Domain entities and value objects.
- Separation of domain and persistence models.
4. Architectural Design
Exploring patterns that improve maintainability and separation of concerns.

Topics include:
- Modular monolith architecture.
- Domain-Driven Design.
- CQRS.
- Repository pattern.
- Dependency inversion.
