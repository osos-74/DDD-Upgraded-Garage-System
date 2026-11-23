import { ReservationRepository } from '../../domain/repositories/reservation.repository';
import { StockRepository } from '../../domain/repositories/stock.repository';


export const CreateReservation_UNIT_OF_WORK = Symbol('UNIT_OF_WORK');

export interface TransactionalRepositories {
  reservations: ReservationRepository;
  stocks: StockRepository;
//   ledger: InventoryLedgerRepository;
}

export interface UnitOfWork {
  execute<T>(
    work: (repositories: TransactionalRepositories) => Promise<T>,
  ): Promise<T>;
}