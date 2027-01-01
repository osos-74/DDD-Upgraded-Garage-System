import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

import { ApplicationEventPublisher } from "./shared/application/events/application-event-publisher";

import { APPLICATION_EVENT_PUBLISHER } from "./shared/application/events/application-event-publisher";

import { QuotationApprovedEvent } from "./modules/quotation/application/events/quotation-approved.event";
import {ApproveQuotationEventCommand} from './modules/quotation/application/use-cases/approve-quotation/commands/approve-quotation.event.command'
import { CommandBus } from "@nestjs/cqrs";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const commandBus = app.get(CommandBus);

    await commandBus.execute(
      new ApproveQuotationEventCommand("01a1aac5-94ef-7439-86d5-7f1f6f79588d"),
    );

    console.log("Event-driven quotation approval completed.");
  } catch (error) {
    console.error("Workflow failed:", error);
  } finally {
    await app.close();
  }
}

bootstrap();
