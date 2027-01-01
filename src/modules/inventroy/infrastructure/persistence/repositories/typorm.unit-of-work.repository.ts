import { Injectable } from "@nestjs/common";
import { DataSource, EntityManager } from "typeorm";

import {
  UnitOfWork,
  InventoryRepositories,
  IsolationLevel,
} from "../../../application/ports/unit-of-work.port";

import { TransactionManager } from "../../../../../shared/application/ports/transaction-manager.port";

import { TypeOrmTransactionStorage } from "../../../../../shared/infrastructure/database/typeorm/typeorm-transaction.storage";
import { TypeOrmReservationRepository } from "./typorm-reservation.repository";
import { TypeOrmStockRepository } from "./typorm-stock.repository";
// import { TypeOrmInventoryLedgerRepository } from './repositories/typeorm-inventory-ledger.repository';

export class TypeOrmTransactionContext implements TransactionManager {
  constructor(public readonly manager: EntityManager) {}
}

@Injectable()
export class TypeOrmInventoryUnitOfWork implements UnitOfWork {
  constructor(
    private readonly dataSource: DataSource,
    private readonly storage: TypeOrmTransactionStorage,
  ) {}
  async execute<T>(
    operation: (repositories: InventoryRepositories) => Promise<T>,
    isolationLevel: IsolationLevel = "READ COMMITTED",
    tx?: TransactionManager,
  ): Promise<T> {
    // 2. Otherwise, check the current asynchronous execution context.
    const existingManager = this.storage.getContext();

    // 3. If a transaction already exists, participate in it.
    if (existingManager) {
      const repositories = this.createRepositories(existingManager);
      return operation(repositories);
    }

    // 4. Otherwise, create a new transaction.
    return this.dataSource.transaction(isolationLevel, async (manager) => {
      const repositories = this.createRepositories(manager);
      return operation(repositories);
    });
  }

  createRepositories(manager: EntityManager): InventoryRepositories {
    return {
      stocks: new TypeOrmStockRepository(manager),
      reservations: new TypeOrmReservationRepository(manager),
      //   ledger: new TypeOrmInventoryLedgerRepository(manager),
    };
  }
}
