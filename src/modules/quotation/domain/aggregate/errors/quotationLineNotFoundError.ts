
export class QuotationLineNotFoundError extends Error {
  constructor(lineId: string) {
    super(
      `Quotation line ${lineId} was not found`,
    );

    this.name = 'QuotationLineNotFoundError';
  }
}