import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quantity } from "../value-object/quantity";


export class ReservationLine {
  private constructor(
    public readonly id: Uuid,
    public readonly productId: Uuid,
    public readonly locationId: Uuid,
    private readonly quantity: Quantity,
    private consumedQuantity: Quantity,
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
    );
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
): ReservationLine {
  return new ReservationLine(
    id,
    productId,
    locationId,
    quantity,
    consumedQuantity,
  );
}
}