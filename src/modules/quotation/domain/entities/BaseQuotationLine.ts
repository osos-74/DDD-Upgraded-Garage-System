import { Uuid } from '@nestjstools/domain-driven-starter/lib/value-object/uuid';
import { Amount } from '../value-object/amount';
import { Quantity } from '../value-object/quantity';


export abstract class QuotationLine {
  protected constructor(
    protected readonly id: Uuid,
    protected readonly name: string,
    protected readonly unitPrice: Amount,
  ) {}

/*******getters********/

public getId(): Uuid {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  // public getDescription(): string {
  //   return this.description;
  // }

  public getUnitPrice(): Amount {
    return this.unitPrice;
  }



  public abstract getTotal(): Amount;
  
  




}
