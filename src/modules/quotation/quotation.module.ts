import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { QUOTATION_REPOSITORY } from "./domain/repositories/quotation.repository";
import { TypeOrmQuotationRepository } from "./infrastructure/persistence/repositories/typorm-quotation.repository";
import { QuotationEntity } from "./infrastructure/persistence/entities/quotation.orm-entity";
import { QuotationLineEntity } from "./infrastructure/persistence/entities/quotation-line.orm-entity";
import { CqrsModule } from "@nestjs/cqrs";
import { QuotationController } from "./presentation/http/quotation.controller";
import { CreateQuotationHandler } from "./application/use-cases/create-quotation/create-quotation.handler";
import { QuotationLineFactory } from "./domain/factories/quotation-line.factory";
import { QuotationCreatedHandler } from "./application/use-cases/events/quotation-created.handler";
import { InventoryModule } from "../inventroy/inventory.module";
import { QuotationEventTestService } from "./application/use-cases/events/quotation-approve-requested.event";
import { ApproveQuotationHandler } from "./application/use-cases/approve-quotation/handlers/approve-quotation.handeler";
import { ApproveQuotationViaEventsHandler } from "./application/use-cases/approve-quotation/handlers/approve-quotation-via-event.handler";

import { QuotationApiAdapter } from "./public/quotation-api.adapter";
import { QUOTATION_API } from "./public/quotation-api.port";

import { ApplicationEventsModule } from "../../shared/infrastructure/events/application.event.module";
@Module({
  imports: [
  CqrsModule,

  TypeOrmModule.forFeature([
    QuotationEntity,
    QuotationLineEntity,
  ]),

  InventoryModule,
  ApplicationEventsModule,
],
  controllers: [QuotationController],
  providers: [
    {
      provide: QUOTATION_REPOSITORY,
      useClass: TypeOrmQuotationRepository,
    },
    ApproveQuotationHandler,
    CreateQuotationHandler,
    QuotationLineFactory,
    QuotationCreatedHandler,
    QuotationEventTestService,
    QuotationApiAdapter,
    QuotationEventTestService,
    ApproveQuotationViaEventsHandler,
    {
      provide: QUOTATION_API,
      useExisting: QuotationApiAdapter,
    },
  ],
  exports: [QUOTATION_API],
})
export class QuotationModule {}
