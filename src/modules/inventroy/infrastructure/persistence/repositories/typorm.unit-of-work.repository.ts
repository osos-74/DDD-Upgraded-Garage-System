import { Injectable } from "@nestjs/common";
import { DataSource, EntityManager } from "typeorm";

import {
  UnitOfWork,
  InventoryRepositories,
  IsolationLevel,
  TransactionManager,
} from "../../../application/ports/unit-of-work.port";

import { TypeOrmReservationRepository } from "./typorm-reservation.repository";
import { TypeOrmStockRepository } from "./typorm-stock.repository";
// import { TypeOrmInventoryLedgerRepository } from './repositories/typeorm-inventory-ledger.repository';

export class TypeOrmTransactionContext implements TransactionManager {
  constructor(public readonly manager: EntityManager) {}
}

@Injectable()
export class TypeOrmInventoryUnitOfWork implements UnitOfWork {
  constructor(private readonly dataSource: DataSource) {}

  async execute<T>(
    operation: (repositories: InventoryRepositories) => Promise<T>,
    isolationLevel: IsolationLevel = "READ COMMITTED",
    manager?: EntityManager,
  ): Promise<T> {
    if (manager && manager instanceof EntityManager) {
      const repositories = this.createRepositories(manager);
      return operation(repositories);
    }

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
