import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { QUOTATION_REPOSITORY } from "./domain/repositories/quotation.repository";
import { TypeOrmQuotationRepository } from "./infrastructure/persistence/repositories/typorm-quotation.repository";
import { QuotationEntity } from "./infrastructure/persistence/entities/quotation.orm-entity";
import { QuotationLineEntity } from "./infrastructure/persistence/entities/quotation-line.orm-entity";
import { CqrsModule } from '@nestjs/cqrs';
import { QuotationController } from './presentation/http/quotation.controller';
import { CreateQuotationHandler } from './application/use-cases/commands/create-quotation/create-quotation.handler';
import { QuotationLineFactory } from './domain/factories/quotation-line.factory';
import { QuotationCreatedHandler } from "./application/use-cases/events/quotation-created.handler";
import { InventoryModule } from "../inventroy/inventory.module";

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([
      QuotationEntity,
      QuotationLineEntity,
      InventoryModule,
    ]),
  ],
  controllers: [QuotationController],
  providers: [
    {
      provide: QUOTATION_REPOSITORY,
      useClass: TypeOrmQuotationRepository,
    },
    CreateQuotationHandler,
    QuotationLineFactory,
    QuotationCreatedHandler,
  ],
})
export class QuotationModule {}