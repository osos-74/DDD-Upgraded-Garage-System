
export class RestockStockCommand {
  constructor(
    public readonly productId: string,
    public readonly locationId: string,
    public readonly quantity: number,
  ) {}
}
