import { Uuid } from "@nestjstools/domain-driven-starter";
import { Amount } from "../value-object/amount";
import { Quantity } from "../value-object/quantity";

export type CreateQuotationLineParams =
  | {
      type: 'PART';
      name: string;
      partId: Uuid;
      quantity: Quantity;
      unitPrice: Amount;

      
    }
  | {
      type: 'SERVICE';
      name: string;
      serviceId: Uuid;
      unitPrice: Amount;
    };

