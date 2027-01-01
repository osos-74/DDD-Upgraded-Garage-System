import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import {  TypeOrmStockRepository } from "./infrastructure/persistence/repositories/typorm-stock.repository";
import { TypeOrmInventoryUnitOfWork  } from "./infrastructure/persistence/repositories/typorm.unit-of-work.repository";
import { CqrsModule } from '@nestjs/cqrs'
import { StockEntity } from "./infrastructure/persistence/entities/stock.orm-entity";
import {  ReservationOrmEntity} from "./infrastructure/persistence/entities/reservation.orm-entity";

import { StockController } from "./presentation/controller";
import { RestockStockHandler } from "./application/use-cases/handler/restock.handler";
import { STOCK_REPOSITORY } from "./domain/repositories/stock.repository";
import {INVENTORY_UNIT_OF_WORK  } from "./application/ports/unit-of-work.port";


import { EntityManager } from 'typeorm';
import { RESERVATION_REPOSITORY } from "./domain/repositories/reservation.repository";
import { TypeOrmReservationRepository } from "./infrastructure/persistence/repositories/typorm-reservation.repository";
import { CreateReservationHandler } from "./application/use-cases/handler/create-reservation.handler";
import { CancelReservationHandler } from'./application/use-cases/handler/cancel-reservation.handler'
import { ReservationLineOrmEntity } from
  "./infrastructure/persistence/entities/reservation-line.orm-entity";

import { INVENTORY_API } from "./public/inventory-api";
// import { QuotationApprovedHandler, } from "./application/event-handlers/quotation-approved.event.handler";
import { InventoryReservationAdapter } from "./public/inventory-reservation.adapter";
import { QuotationApprovedEventHandler } from
  './application/event-handlers/quotation-approved.event.handler';
  @Module({
  imports: [
    TypeOrmModule.forFeature([
      StockEntity,
      ReservationOrmEntity,
      ReservationLineOrmEntity,
    ]),
    CqrsModule,
  ],

  controllers: [StockController],

  providers: [
    {
      provide: STOCK_REPOSITORY,
      useFactory: (manager: EntityManager) =>
        new TypeOrmStockRepository(manager),
      inject: [EntityManager],
    },    {
      provide: RESERVATION_REPOSITORY,
      useFactory: (manager: EntityManager) =>
        new TypeOrmReservationRepository(manager),
      inject: [EntityManager],
    },

    {
      provide: INVENTORY_UNIT_OF_WORK,
      useClass: TypeOrmInventoryUnitOfWork,
    },
    {
      provide: INVENTORY_API,
      useClass: InventoryReservationAdapter,
    },

    RestockStockHandler,
    CreateReservationHandler,
    CancelReservationHandler,
    QuotationApprovedEventHandler,
  ],
    exports: [INVENTORY_API],
})
export class InventoryModule {}