
export class Quantity {
  private constructor(private readonly value: number) {}
  
  public static create(value: number): Quantity {
    if (!Number.isInteger(value)) {
      throw new Error('Quantity must be an integer');
    }

    if (value < 0) {
      throw new Error('Quantity must be a positive integer');
    }

    return new Quantity(value);
  }

  static zero(): Quantity {
    return new Quantity(0);
  }

  static of(value: number): Quantity {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new Error("Quantity must be a non-negative safe integer");
    }

    return new Quantity(value);
  }

  getValue(): number {
    return this.value;
  }

  add(other: Quantity): Quantity {
    return Quantity.of(this.value + other.value);
  }

  subtract(other: Quantity): Quantity {
    if (other.value > this.value) {
      throw new Error("Insufficient quantity");
    }

    return Quantity.of(this.value - other.value);
  }

  isGreaterThan(other: Quantity): boolean {
    return this.value > other.value;
  }

  isGreaterThanOrEqual(other: Quantity): boolean {
    return this.value >= other.value;
  }
   isLessThanOrEqual(other: Quantity): boolean {
    return this.value <= other.value;
  }
  isNegative(): boolean {
    return this.value < 0;
  }

  equals(other: Quantity): boolean {
    return this.value === other.value;
  }

  isZero(): boolean {
    return this.value === 0;
  }
}
