import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Uuid } from '@nestjstools/domain-driven-starter';

import { CreateReservation } from '../commands/create-reservation';
import {
  UnitOfWork,
  CreateReservation_UNIT_OF_WORK,
} from '../../ports/unit-of-work.port';

import { Reservation } from '../../../domain/entities/reservation';
import { ReservationLine } from '../../../domain/entities/reservation-lines';
import {ReservationLineDomainMapper} from '../mapper/reservationLine.mapper'

// import { InsufficientStockError } from '../../../domain/errors/insufficient-stock.error';

@CommandHandler(CreateReservation)
export class CreateReservationHandler
  implements ICommandHandler<CreateReservation>
{
  constructor(
    @Inject(CreateReservation_UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,
  ) {}

  async execute(command: CreateReservation): Promise<void> {
    await this.unitOfWork.execute(
      async ({ reservations, stocks }) => {
        const reservation = Reservation.create(
          Uuid.generate(),
        );

        // Sort stock requests to keep a consistent allocation order.
        const lines = [...command.reservationLine].sort((a, b) => {
          const first = `${a.productId}:${a.locationId}`;
          const second = `${b.productId}:${b.locationId}`;

          return first.localeCompare(second);
        });

        for (const line of lines) {
         
          const productId = line.productId
          const locationId = line.locationId
          const quantity = line.quantity
          // 1. Atomically allocate stock.
          const allocated = await stocks.allocate(
            productId,
            locationId,
            line.quantity,
          );

          if (!allocated) {
            throw new Error("No Sufficient Stock "
             
            );
          }

          // 2. Record the allocated quantity in the reservation aggregate.
          for (const line of lines)
          {
            reservation.addLine(ReservationLineDomainMapper.toDomain(line))
          }
          
        }

        // 3. Persist the reservation.
        await reservations.save(reservation);
      },
    );
  }
}