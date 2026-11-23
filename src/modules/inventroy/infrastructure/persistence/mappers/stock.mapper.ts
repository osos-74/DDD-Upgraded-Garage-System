import { Stock } from '../../../domain/entities/stock';
import { Quantity } from '../../../domain/value-object/quantity';
import { StockEntity } from '../entities/stock.orm-entity';
import { Uuid } from '@nestjstools/domain-driven-starter';

export class StockMapper {
  static toDomain(model: StockEntity): Stock {
    return Stock.reconstitute(
      Uuid.fromString(model.productId),
      Uuid.fromString(model.locationId),
      Quantity.create(model.onHand),
      Quantity.create(model.reserved),
    );
  }

  static toPersistence(stock: Stock): StockEntity {
    const stockEntity = new StockEntity();

    stockEntity.productId = stock.getProductId().toString();
    stockEntity.locationId = stock.getLocationId().toString();
    stockEntity.onHand = stock.getOnHand().getValue();
    stockEntity.reserved = stock.getReserved().getValue();

    return stockEntity;
  }
}