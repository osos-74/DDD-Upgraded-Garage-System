import { ReservationLine } from '../../../domain/entities/reservation-lines';
import { ReservationLineOrmEntity } from '../entities/reservation-line.orm-entity';
import { Uuid } from '@nestjstools/domain-driven-starter';
import { Quantity } from '../../../domain/value-object/quantity';

export class ReservationLineMapper {
  static toDomain(
    entity: ReservationLineOrmEntity,
  ): ReservationLine {
    return ReservationLine.reconstitute(
      Uuid.fromString(entity.id),
      Uuid.fromString(entity.productId),
      Uuid.fromString(entity.locationId),
      Quantity.create(entity.quantity),
      Quantity.create(entity.consumedQuantity),
      entity.cancelled
    );
  }

  static toPersistence(
    line: ReservationLine,
  ): ReservationLineOrmEntity {
    const entity = new ReservationLineOrmEntity();

    entity.id = line.id.toString();
    entity.productId = line.productId.toString();
    entity.locationId = line.locationId.toString();
    entity.quantity = line.getQuantity().getValue();
    entity.consumedQuantity = line.getConsumedQuantity().getValue();
    entity.cancelled = line.isCancelled();

    return entity;
  } 
}