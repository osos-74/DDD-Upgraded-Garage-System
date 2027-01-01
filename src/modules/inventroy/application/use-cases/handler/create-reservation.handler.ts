import { Inject } from "@nestjs/common";
import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Uuid } from "@nestjstools/domain-driven-starter";

import { CreateReservation } from "../commands/create-reservation";
import {
  UnitOfWork,
  INVENTORY_UNIT_OF_WORK,
  
} from "../../ports/unit-of-work.port";
import {TransactionManager} from "../../../../../shared/application/ports/transaction-manager.port"
import { Reservation } from "../../../domain/entities/reservation";
import { Stock } from "../../../domain/entities/stock";

import { ReservationLine } from "../../../domain/entities/reservation-lines";
import { ReservationLineDomainMapper } from "../mapper/reservationLine.mapper";
import { Quantity } from "../../../domain/value-object/quantity";
import {IsolationLevel} from "../../ports/unit-of-work.port";
// import { InsufficientStockError } from '../../../domain/errors/insufficient-stock.error';



@CommandHandler(CreateReservation)
export class CreateReservationHandler implements ICommandHandler<CreateReservation> {
  constructor(
    @Inject(INVENTORY_UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,
  ) {}

  async execute(command: CreateReservation,  transactionContext?: TransactionManager,
): Promise<string> {

     return await this.unitOfWork.execute(async ({ reservations, stocks },) => {
      const reservation = Reservation.create(Uuid.generate());

      // Sort stock requests to keep a consistent allocation order.
      const lines = [...command.reservationLine].sort((a, b) => {
        const first = `${a.productId}:${a.locationId}`;
        const second = `${b.productId}:${b.locationId}`;

        return first.localeCompare(second);
      });

      for (const line of lines) {
        const productId = line.productId;
        const locationId = line.locationId;
        const quantity = Quantity.create(line.quantity);
        const stock = await stocks.findForUpdate(productId, locationId);

        if (!stock) {
          throw new Error(
            `Stock not found for product ${productId} at location ${locationId}`,
          );
        }
        // Check if there is sufficient stock available according to the domain rules defined in the Stock entity.
        stock.reserve(quantity);
        //save the stock after reserving the quantity
        await stocks.save(stock);

        // Add the reservation line to the reservation aggregate.
        reservation.addLine(ReservationLineDomainMapper.toDomain(line));
      }
      //save the reservation after all lines have been processed
      const reservationId = await reservations.save(reservation);
      return reservationId;
   
    },"READ COMMITTED",transactionContext);
  }
}
