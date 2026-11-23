import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quotation } from "../aggregate/quotation";

export interface QuotationRepository {
  save(quotation: Quotation): Promise<void>;

  findById(id: Uuid): Promise<Quotation | null>; // 
}

export const QUOTATION_REPOSITORY = Symbol("QUOTATION_REPOSITORY");
