import { ReservationRepository } from '../../domain/repositories/reservation.repository';
import { StockRepository } from '../../domain/repositories/stock.repository';


export const INVENTORY_UNIT_OF_WORK = Symbol('UNIT_OF_WORK');

export interface InventoryRepositories {
  reservations: ReservationRepository;
  stocks: StockRepository;
//   ledger: InventoryLedgerRepository;
}

export interface UnitOfWork {
  execute<T>(
    work: (repositories: InventoryRepositories) => Promise<T>,
  ): Promise<T>;
}