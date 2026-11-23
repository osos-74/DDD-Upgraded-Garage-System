import { Column, Entity, PrimaryColumn } from "typeorm";
import { OneToMany } from "typeorm";
import { QuotationLineEntity } from "./quotation-line.orm-entity";

@Entity({ name: "quotations" })
export class QuotationEntity {
  @PrimaryColumn("uuid")
  id!: string;
  @OneToMany(() => QuotationLineEntity, (line) => line.quotation)
  lines!: QuotationLineEntity[];
  @Column({ name: "customer_id", type: "uuid" })
  customerId!: string;

  @Column({ name: "vehicle_id", type: "uuid" })
  vehicleId!: string;

  @Column({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @Column({ type: "varchar", length: 20 })
  state!: string;

  @Column({ type: "numeric", precision: 12, scale: 2 })
  discount!: number;
}
