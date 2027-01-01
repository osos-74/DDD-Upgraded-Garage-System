import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Check,
} from 'typeorm';

import { ReservationOrmEntity } from './reservation.orm-entity';

@Entity('reservation_lines')
@Check(
  'CHK_reservation_line_quantity',
  '"quantity" > 0',
)
@Check(
  'CHK_reservation_line_consumed_quantity',
  '"consumed_quantity" >= 0 AND "consumed_quantity" <= "quantity"',
)
export class ReservationLineOrmEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({
    name: 'product_id',
    type: 'uuid',
  })
  productId!: string;

  @Column({
    name: 'location_id',
    type: 'uuid',
  })
  locationId!: string;

  @Column({
    type: 'integer',
  })
  quantity!: number;

  @Column({
    name: 'consumed_quantity',
    type: 'integer',
    default: 0,
  })
  consumedQuantity!: number;
  
  @Column({
    name: 'isCancelled',
    type: 'boolean',
    default: false,
  })
  cancelled!: boolean;

  @ManyToOne(
    () => ReservationOrmEntity,
    (reservation) => reservation.lines,
    {
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'reservation_id',
  })
  reservation!: ReservationOrmEntity;
}