export class Quantity {
  private constructor(
    private readonly value: number,
  ) {}

  public static create(value: number): Quantity {
    if (!Number.isInteger(value)) {
      throw new Error('Quantity must be an integer');
    }

    if (value <= 0) {
      throw new Error('Quantity must be greater than zero');
    }

    return new Quantity(value);
  }

  public getValue(): number {
    return this.value;
  }

  public equals(other: Quantity): boolean {
    return this.value === other.value;
  }
}