import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  VersionColumn,
} from "typeorm";

import { ReservationLineOrmEntity } from "./reservation-line.orm-entity";

@Entity("reservations")
export class ReservationOrmEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({
    type: "varchar",
    length: 30,
  })
  status!: string;


  @OneToMany(() => ReservationLineOrmEntity, (line) => line.reservation, {
    cascade: ["insert", "update"],
  })
  lines!: ReservationLineOrmEntity[];

  @CreateDateColumn({
    name: "created_at",
    type: "timestamptz",
  })
  createdAt!: Date;
}
