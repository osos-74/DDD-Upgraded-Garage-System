import { Reservation,ReservationStatus } from '../../../domain/entities/reservation';
import { ReservationOrmEntity } from '../entities/reservation.orm-entity';
import { ReservationLineMapper } from './reservation-line.mapper';
import { Uuid } from '@nestjstools/domain-driven-starter';
export class ReservationMapper {
  static toDomain(
    entity: ReservationOrmEntity,
  ): Reservation {
    const lines = entity.lines.map(
      ReservationLineMapper.toDomain,
    );

    return Reservation.reconstitute(
      Uuid.fromString(entity.id),
      lines,
      entity.status as ReservationStatus,
    );
  }

 static toPersistence(
  reservation: Reservation,
): ReservationOrmEntity {
  const entity = new ReservationOrmEntity();

  entity.id = reservation.id.toString();
  entity.status = reservation.getStatus();

  entity.lines = reservation.getLines().map((line) => {
    const lineEntity = ReservationLineMapper.toPersistence(line);
    lineEntity.reservation = entity;

    return lineEntity;
  });

  return entity;
} 
  
}