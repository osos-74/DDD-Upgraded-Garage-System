import { ApplicationEvent } from
  '../../../../shared/application/events/application-event';


export interface ApprovedPart {
  productId: string;
  quantity: number;
}
export class QuotationApprovedEvent extends ApplicationEvent {
  static readonly EVENT = 'quotation.approved';
  readonly eventName = QuotationApprovedEvent.EVENT;

  constructor(
    public readonly quotationId: string,
    public readonly parts: ApprovedPart[],
  ) {
    super();
  }
}


