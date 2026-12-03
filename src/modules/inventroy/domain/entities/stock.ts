import { Uuid } from "@nestjstools/domain-driven-starter";
import { Quantity } from "../value-object/quantity";


export class Stock {
  private constructor(
    private readonly productId: Uuid,
    private readonly locationId: Uuid,
    private onHand: Quantity,
    private reserved: Quantity,
  ) {}

  static create(
    productId: Uuid,
    locationId: Uuid,
    initialQuantity: Quantity,
  ): Stock {
    if (initialQuantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Initial quantity cannot be negative');
    }

    return new Stock(
      productId,
      locationId,
      initialQuantity,
      Quantity.zero(),
    );
  }

  restock(quantity: Quantity): void {
    if (quantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Restock quantity must be positive');
    }

    this.onHand = this.onHand.add(quantity);
  }

  reserve(quantity: Quantity): void {
    if (quantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Reservation quantity must be positive');
    }

    if (quantity.isGreaterThan(this.availableQuantity())) {
      throw new Error('Insufficient available stock');
    }

    this.reserved = this.reserved.add(quantity);
  }

  release(quantity: Quantity): void {
    if (quantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Release quantity must be positive');
    }

    if (quantity.isGreaterThan(this.reserved)) {
      throw new Error('Insufficient reserved stock');
    }

    this.reserved = this.reserved.subtract(quantity);
  }

  consumeAvailable(quantity: Quantity): void {
    if (quantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Consumption quantity must be positive');
    }

    if (quantity.isGreaterThan(this.availableQuantity())) {
      throw new Error('Insufficient available stock');
    }

    this.onHand = this.onHand.subtract(quantity);
  }

  consumeReserved(quantity: Quantity): void {
    if (quantity.isLessThanOrEqual(Quantity.zero())) {
      throw new Error('Consumption quantity must be positive');
    }

    if (quantity.isGreaterThan(this.reserved)) {
      throw new Error('Insufficient reserved stock');
    }

    this.onHand = this.onHand.subtract(quantity);
    this.reserved = this.reserved.subtract(quantity);
  }

  availableQuantity(): Quantity {
    return this.onHand.subtract(this.reserved);
  }

  static reconstitute(
  productId: Uuid,
  locationId: Uuid,
  onHand: Quantity,
  reserved: Quantity,
): Stock {
  if (onHand.isNegative() || reserved.isNegative()) {
    throw new Error('Stock quantities cannot be negative');
  }

  if (reserved.isGreaterThan(onHand)) {
    throw new Error('Reserved quantity cannot exceed on-hand quantity');
  }

  return new Stock(productId, locationId, onHand, reserved);
}

getProductId(): Uuid {
  return this.productId;
}

getLocationId(): Uuid {
  return this.locationId;
}

getOnHand(): Quantity {
  return this.onHand;
}

getReserved(): Quantity {
  return this.reserved;
}




}
