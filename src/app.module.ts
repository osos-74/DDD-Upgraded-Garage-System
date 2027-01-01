import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { QuotationModule } from "./modules/quotation/quotation.module";
import { InventoryModule } from "./modules/inventroy/inventory.module";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { DatabaseModule } from "./shared/infrastructure/database/database.module";
import { QuotationApprovalModule } from "./workflow/quotation-approval/quotation-approval.module";
import {ApplicationEventsModule} from '../src/shared/infrastructure/events/application.event.module'

@Module({
  imports: [
    EventEmitterModule.forRoot(),

    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5433,
      username: "garage",
      password: "garage_dev_password",
      database: "garage_db",
      autoLoadEntities: true,
      synchronize: true,
    }),
    QuotationModule,
    InventoryModule,
    DatabaseModule,
    QuotationApprovalModule,
    ApplicationEventsModule,
  ],
})
export class AppModule {}
