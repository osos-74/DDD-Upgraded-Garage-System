import { Uuid } from "@nestjstools/domain-driven-starter/lib/value-object/uuid";
import { Amount } from "../value-object/amount";
import { Quantity } from "../value-object/quantity";
import { QuotationLine } from "./BaseQuotationLine";
import { type } from "./BaseQuotationLine";
export class PartQuotationLine extends QuotationLine {
  constructor(
    id: Uuid,
    private readonly _partId: Uuid,
    name: string,
    unitPrice: Amount,
    private _quantity: Quantity,
    type: "PART",
  ) {
    super(id, name, type, unitPrice);
  }

  public getPartId(): Uuid {
    return this._partId;
  }
  public getQuantity(): Quantity {
    return this._quantity;
  }

  public getTotal(): Amount {
    return this.unitPrice.multiply(this._quantity.getValue());
  }

  public changeQuantity(quantity: Quantity): void {
    this._quantity = quantity;
  }
}
