export const QUOTATION_API = Symbol('QUOTATION_API');

export interface QuotationApi {
  approve(quotationId: string): Promise<void>;
}