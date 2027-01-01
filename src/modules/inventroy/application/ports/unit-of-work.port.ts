// import { EntityManager } from "typeorm";
import { ReservationRepository } from "../../domain/repositories/reservation.repository";
import { StockRepository } from "../../domain/repositories/stock.repository";
import {TransactionManager} from "../../../../shared/application/ports/transaction-manager.port"

export const INVENTORY_UNIT_OF_WORK = Symbol("UNIT_OF_WORK");

export interface InventoryRepositories {
  reservations: ReservationRepository;
  stocks: StockRepository;
  //   ledger: InventoryLedgerRepository;
}

// export interface UnitOfWork {
//   execute<T>(
//     work: (repositories: InventoryRepositories) => Promise<T>,

//   ): Promise<T>;
// }


export type IsolationLevel =
  | "READ UNCOMMITTED"
  | "READ COMMITTED"
  | "REPEATABLE READ"
  | "SERIALIZABLE";

export interface UnitOfWork {
  execute<T>(
    work: (repositories: InventoryRepositories) => Promise<T>,
    isolationLevel?: IsolationLevel,
    tx?: TransactionManager,
  ): Promise<T>;
}
