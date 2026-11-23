import { ReservationLineCommand } from '../commands/create-reservation';
import { Reservation } from '../../../domain/entities/reservation';
import { ReservationLine } from '../../../domain/entities/reservation-lines';

import { Quantity } from '../../../domain/value-object/quantity';
import { Uuid } from '@nestjstools/domain-driven-starter';  

export class ReservationLineDomainMapper {

  static toDomain(command:ReservationLineCommand): ReservationLine{
    return  ReservationLine.create(
      Uuid.generate(),  
      Uuid.fromString(command.productId),
      Uuid.fromString(command.locationId),
      Quantity.create(command.quantity)

    );
  }
}