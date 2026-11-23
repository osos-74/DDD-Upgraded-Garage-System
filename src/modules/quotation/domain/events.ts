import { DomainEvent } from '@nestjstools/domain-driven-starter';

export class QuotationApprovedEvent implements DomainEvent {
  public readonly id: string;

  constructor(
    public readonly quotationId: string,
    public readonly occurredAt: Date,
  ) {
    this.id = crypto.randomUUID();
  }
}

export class QuotationRejectedEvent implements DomainEvent {
  public readonly id: string;

  constructor(
    public readonly quotationId: string,
    public readonly occurredAt: Date,
  ) {
    this.id = crypto.randomUUID();
  }
}