import { Amount } from './amount';

export class Discount {
  private constructor(
    private readonly percentage: number,
  ) {}

  public static create(percentage: number): Discount {
    if (!Number.isFinite(percentage)) {
      throw new Error('Discount must be a valid number');
    }

    if (percentage < 0 || percentage > 100) {
      throw new Error('Discount must be between 0 and 100');
    }

    return new Discount(percentage);
  }

  public getValue(): number {
    return this.percentage;
  }

  public applyTo(amount: Amount): Amount {
    const discountAmount =
      amount.getValue() * (this.percentage / 100);

    return Amount.create(
      amount.getValue() - discountAmount,
    );
  }

public equals(other: Discount): boolean {
    return this.percentage === other.percentage;
  }
}