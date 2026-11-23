import {DomainEvent,Uuid} from "@nestjstools/domain-driven-starter";

/**
 * Raised when a quotation is created. 
 */
export class QuotationCreatedEvent implements DomainEvent {
  public readonly id: string;

  constructor(
    public readonly quotationId: string,
    public readonly customerId: string,
    public readonly vehicleId: string,
    public readonly occurredAt: Date,
  ) {
    this.id = Uuid.generate().toString();
    this.occurredAt = new Date();
  }
}
