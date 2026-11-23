
export class QuotationCannotBeApprovedError extends Error {
  constructor(reason: string) {
    super(
      `Quotation cannot be approved: ${reason}`,
    );

    this.name = 'QuotationCannotBeApprovedError';
  }
}
