import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

import {
  UnitOfWork,
  InventoryRepositories,
  IsolationLevel,
} from '../../../application/ports/unit-of-work.port';

import { TypeOrmReservationRepository } from './typorm-reservation.repository';
import { TypeOrmStockRepository } from './typorm-stock.repository';
// import { TypeOrmInventoryLedgerRepository } from './repositories/typeorm-inventory-ledger.repository';

@Injectable()
export class TypeOrmInventoryUnitOfWork
  implements UnitOfWork
{
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async execute<T>(
  operation: (
    repositories: InventoryRepositories,
  ) => Promise<T>,
  isolationLevel: IsolationLevel = 'READ COMMITTED',
): Promise<T> {
  return this.dataSource.transaction(
    isolationLevel,
    async (manager) => {
      const repositories: InventoryRepositories = {
        stocks: new TypeOrmStockRepository(manager),
        reservations: new TypeOrmReservationRepository(manager),
      };

      return operation(repositories);
    },
  );
}
}