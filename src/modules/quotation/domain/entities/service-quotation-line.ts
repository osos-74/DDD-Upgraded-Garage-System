import { Amount } from "../value-object/amount";
import { Quantity } from "../value-object/quantity";
import { QuotationLine, type } from "./BaseQuotationLine";
import { Uuid } from "@nestjstools/domain-driven-starter";

export class ServiceQuotationLine extends QuotationLine {
  constructor(
    id: Uuid,
    private readonly serviceId: Uuid,
    name: string,
    type: "SERVICE",
    unitPrice: Amount,
  ) {
    super(id, name, type, unitPrice);
  }
  public getServiceId(): Uuid {
    return this.serviceId;
  }
  public getTotal(): Amount {
    return this.unitPrice;
  }
}
