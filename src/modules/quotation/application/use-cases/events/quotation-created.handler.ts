import { EventsHandler, IEventHandler } from "@nestjs/cqrs";
import { QuotationCreatedEvent } from "../../../domain/events/quotation-created.event";

@EventsHandler(QuotationCreatedEvent)
export class QuotationCreatedHandler
  implements IEventHandler<QuotationCreatedEvent>
{
  handle(event: QuotationCreatedEvent): void {
    console.log("Quotation created:", {
      eventId: event.id,
      quotationId: event.quotationId,
      customerId: event.customerId,
      vehicleId: event.vehicleId,
      occurredAt: event.occurredAt,
    });
  }
}