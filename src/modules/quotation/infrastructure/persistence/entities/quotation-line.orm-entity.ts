import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { QuotationEntity } from "./quotation.orm-entity";

@Entity({ name: "quotation_lines" })
export class QuotationLineEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ name: "quotation_id", type: "uuid" })
  quotationId!: string;

  @ManyToOne(() => QuotationEntity, { onDelete: "CASCADE" })
  @JoinColumn({ name: "quotation_id" })
  quotation!: QuotationEntity;

  @Column({ type: "varchar", length: 20 })
  type!: "PART" | "SERVICE";

@Column({ name: 'reference_id', type: 'uuid' })
referenceId!: string;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ name: "unit_price", type: "numeric", precision: 12, scale: 2 })
  unitPrice!: number;

  @Column({ type: "integer", nullable: true })
  quantity!: number | null;

@Column({ type: 'text', nullable: true })
description?: string | null;
}
