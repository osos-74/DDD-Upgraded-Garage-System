import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quantity } from "../value-object/quantity";
import { StockAllocation } from "../value-object/stock-allocation";
export class ReservationLine {
   
  private constructor(
    public readonly id: Uuid,
    public readonly productId: Uuid,
    public readonly locationId: Uuid,
    private readonly quantity: Quantity,
    private consumedQuantity: Quantity,
    private cancelled: boolean 
    
  ) {}

  static create(
    id: Uuid,
    productId: Uuid,
    locationId: Uuid,
    quantity: Quantity,
    
  ): ReservationLine {
    return new ReservationLine(
      id,
      productId,
      locationId,
      quantity,
      Quantity.zero(),
      false

    );
  }

  isCancelled(): boolean {
    return this.cancelled;
  }
  getQuantity(): Quantity {
    return this.quantity;
  }

  getConsumedQuantity(): Quantity {
    return this.consumedQuantity;
  }

  getRemainingQuantity(): Quantity {
    return Quantity.create(
      this.quantity.getValue() -
        this.consumedQuantity.getValue(),
    );
  }

    getRemainingAllocation(): StockAllocation[] {
    if (this.getRemainingQuantity().getValue() === 0) {
      return [];
    }
    if(this.isCancelled()) {
      return [];
    }
    const remainingAllocation: StockAllocation = {
      productId: this.productId,
      locationId: this.locationId,
      remainingQuantity: this.getRemainingQuantity(),
    };

    return [remainingAllocation];
  }

  release(): boolean {
    if (!this.cancelled) {
      this.cancelled = true;
    }
    return this.cancelled;
  }

  consume(quantity: Quantity): void {
    if (quantity.getValue() <= 0) {
      throw new Error("Consumption must be positive");
    }

    if (
      quantity.getValue() >
      this.getRemainingQuantity().getValue()
    ) {
      throw new Error("Consumption exceeds remaining quantity");
    }

    this.consumedQuantity = Quantity.create(
      this.consumedQuantity.getValue() +
        quantity.getValue(),
    );
  }

  isConsumed(): boolean {
    return this.consumedQuantity.getValue() ===
      this.quantity.getValue();
  }

  static reconstitute(
  id: Uuid,
  productId: Uuid,
  locationId: Uuid,
  quantity: Quantity,
  consumedQuantity: Quantity,
  cancelled: boolean
): ReservationLine {
  return new ReservationLine(
    id,
    productId,
    locationId,
    quantity,
    consumedQuantity,
    cancelled
  );
}
}