import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

import {
  UnitOfWork,
  TransactionalRepositories,
} from '../../../application/ports/unit-of-work.port';

import { TypeOrmReservationRepository } from './typorm-reservation.repository';
import { TypeOrmStockRepository } from './typorm-stock.repository';
// import { TypeOrmInventoryLedgerRepository } from './repositories/typeorm-inventory-ledger.repository';

@Injectable()
export class TypeOrmUnitOfWork implements UnitOfWork {
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async execute<T>(
    work: (repositories: TransactionalRepositories) => Promise<T>,
  ): Promise<T> {
    return this.dataSource.transaction(
      'READ COMMITTED',
      async (manager) => {
        const repositories: TransactionalRepositories = {
          reservations: new TypeOrmReservationRepository(manager),
          stocks: new TypeOrmStockRepository(manager),
        //   ledger: new TypeOrmInventoryLedgerRepository(manager),
        };

        return work(repositories);
      },
    );
  }
}   