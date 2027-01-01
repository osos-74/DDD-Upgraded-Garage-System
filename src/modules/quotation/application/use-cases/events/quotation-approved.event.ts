export interface QuotationApprovedPart {
  productId: string;
  locationId: string;
  quantity: number;
}

export class QuotationApproved {
  constructor(
    public readonly quotationId: string,
    public readonly parts: QuotationApprovedPart[],
  ) {}
}