export class Amount {
  private constructor(
    private readonly value: number,
  ) {}

  public static create(value: number): Amount {
    if (!Number.isFinite(value)) {
      throw new Error('Amount must be a valid number');
    }

    if (value < 0) {
      throw new Error('Amount cannot be negative');
    }

    return new Amount(value);
  }

  public getValue(): number {
    return this.value;
  }

 public multiply(multiplier: number): Amount {
    if (!Number.isFinite(multiplier)) {
      throw new Error('Multiplier must be a valid number');
    }

    if (multiplier < 0) {
      throw new Error('Multiplier cannot be negative');
    }

    return Amount.create(
      this.value * multiplier,
    );
  }


  public add(other: Amount): Amount {
    return Amount.create(this.value + other.value);
  }

  public subtract(other: Amount): Amount {
    if (this.value < other.value) {
      throw new Error('Resulting amount cannot be negative');
    }

    return Amount.create(this.value - other.value);
  }

  public equals(other: Amount): boolean {
    return this.value === other.value;
  }
}