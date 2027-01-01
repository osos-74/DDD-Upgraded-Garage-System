import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { QuotationApprovalRequested } from
  '../../../../../application/events/quotation-approval-requested.event';

@Injectable()
export class QuotationEventTestService {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  async test(): Promise<void> {
    const event = new QuotationApprovalRequested('test-quotation-123');

    const results = await this.eventEmitter.emitAsync(
      'quotation.approval.requested',
      event,
    );

    console.log('All listeners completed:', results);
  }
}