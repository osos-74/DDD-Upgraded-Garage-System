import {
  Check,
  Column,
  Entity,
  PrimaryColumn,
} from 'typeorm';

@Entity('stock_balances')
@Check(
  'CHK_stock_on_hand_non_negative',
  '"on_hand" >= 0',
)
@Check(
  'CHK_stock_reserved_non_negative',
  '"reserved" >= 0',
)
@Check(
  'CHK_stock_reserved_lte_on_hand',
  '"reserved" <= "on_hand"',
)
export class StockEntity {
  @PrimaryColumn('uuid', { name: 'product_id' })
  productId!: string;

  @PrimaryColumn('uuid', { name: 'location_id' })
  locationId!: string;

  @Column({
    name: 'on_hand',
    type: 'integer',
    default: 0,
  })
  onHand!: number;

  @Column({
    type: 'integer',
    default: 0,
  })
  reserved!: number;
}