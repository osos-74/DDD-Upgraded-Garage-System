import { Inject } from "@nestjs/common";
import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Uuid } from "@nestjstools/domain-driven-starter";

import { CreateReservation } from "../commands/create-reservation";
import {
  UnitOfWork,
  INVENTORY_UNIT_OF_WORK,
} from "../../ports/unit-of-work.port";

import { Reservation } from "../../../domain/entities/reservation";
import { Stock } from "../../../domain/entities/stock";

import { ReservationLine } from "../../../domain/entities/reservation-lines";
import { ReservationLineDomainMapper } from "../mapper/reservationLine.mapper";
import { CancelReservationCommand } from "../commands/cancel-reservation";

@CommandHandler(CancelReservationCommand)
export class CancelReservationHandler implements ICommandHandler<CancelReservationCommand> {
  constructor(
    @Inject(INVENTORY_UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,
  ) {}
  async execute(command: CancelReservationCommand): Promise<void> {
    await this.unitOfWork.execute(async ({ reservations, stocks }) => {
      //find reservation by id
      const reservation = await reservations.findById(command.reservationId);
      //cancel
      if (!reservation) {
        throw new Error(
          `Reservation with id ${command.reservationId} not found`,
        );
      }
      const allocations = reservation.cancel();

      //get stock allocation for remaining quantity
      for (const allocation of allocations) {
        const productId = allocation.productId.toString();
        const locationId = allocation.locationId.toString();
        const remainingQuantity = allocation.remainingQuantity;
        //find stock for product and location and apply lock for update
        const stock = await stocks.findForUpdate(productId, locationId);

        if (!stock) {
          throw new Error(
            `Stock not found for product ${productId} at location ${locationId}`,
          );
        }
        //release remaining quantity back to stock according to the domain rules defined in the Stock entity.
        stock.release(remainingQuantity);
        //save the stock after releasing the quantity
        await stocks.save(stock);
      }
      
      //save reservation
        await reservations.save(reservation);
    },"REPEATABLE READ");
  }
}
