import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import {  TypeOrmStockRepository } from "./infrastructure/persistence/repositories/typorm-stock.repository";
import { CqrsModule } from '@nestjs/cqrs'
import { StockEntity } from "./infrastructure/persistence/entities/stock.orm-entity";
import { StockController } from "./presentation/controller";
import { RestockStockHandler } from "./application/use-cases/handler/restock.handler";
import { STOCK_REPOSITORY } from "./domain/repositories/stock.repository";

@Module({
  imports: [
    TypeOrmModule.forFeature([StockEntity]),
    CqrsModule,
  ],
  controllers: [StockController],
  providers: [
    TypeOrmStockRepository,
    {
      provide: STOCK_REPOSITORY,
      useExisting: TypeOrmStockRepository,
    },
    RestockStockHandler,
  ],
})
export class InventoryModule {}