import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quantity } from "../value-object/quantity";

export interface QuotationPartRequirement {
  productId: Uuid;
  quantity: Quantity;
}
