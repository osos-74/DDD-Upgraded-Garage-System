import { Inject, Injectable } from "@nestjs/common";

import {
  APPLICATION_EVENT_PUBLISHER,
  ApplicationEventPublisher,
} from "../../../shared/application/events/application-event-publisher";

import { QuotationApprovedEvent } from "../application/events/quotation-approved.event";

@Injectable()
export class QuotationEventTestService {
  constructor(
    @Inject(APPLICATION_EVENT_PUBLISHER)
    private readonly eventPublisher: ApplicationEventPublisher,
  ) {}

  async testPublication(): Promise<void> {
    await this.eventPublisher.publish(
      new QuotationApprovedEvent("01a1aac5-94ef-7439-86d5-7f1f6f79588d", [
        {
          productId: "550e8400-e29b-41d4-a716-446655440000",
          quantity: 2,
        },
      ]),
    );
  }
}
