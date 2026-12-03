DDD Upgraded Garage System

A modular monolith for managing garage operations, built with NestJS, TypeScript, and PostgreSQL.

The project explores domain-driven design, modular architecture, transactional consistency, and database concurrency control through realistic garage business workflows.

Engineering Focus

The Inventory module is a central engineering focus of this project. It explores:

Stock management across multiple locations.

Reservation and allocation workflows.

Domain-level business invariants.

Transactional consistency across multiple aggregates.

Pessimistic locking and concurrent transaction handling.

Database constraints as a final layer of data integrity.

The goal is to build a system that maintains business correctness under concurrent operations, rather than simply implementing CRUD endpoints.
