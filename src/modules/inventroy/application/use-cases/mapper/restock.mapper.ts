import { RestockStockCommand } from '../commands/restock';
import { Stock } from '../../../domain/entities/stock';
import { Quantity } from '../../../domain/value-object/quantity';
import { Uuid } from '@nestjstools/domain-driven-starter';  

export class RestockStockDomainMapper {

  static toDomain(command:RestockStockCommand): Stock{
    return  Stock.create(
      Uuid.fromString(command.productId),
      Uuid.fromString(command.locationId),
      Quantity.create(command.quantity)

    );
  }
}