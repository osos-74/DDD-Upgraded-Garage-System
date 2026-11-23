import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { RestockStockCommand } from '../commands/restock';
import { StockRepository, STOCK_REPOSITORY } from '../../../domain/repositories/stock.repository';
import { Stock } from '../../../domain/entities/stock';
import { Quantity } from '../../../domain/value-object/quantity';
import { RestockStockDomainMapper } from '../mapper/restock.mapper';

@CommandHandler(RestockStockCommand)
export class RestockStockHandler
  implements ICommandHandler<RestockStockCommand>
{
  constructor(
    @Inject(STOCK_REPOSITORY)
    private readonly stockRepository: StockRepository,
  ) {}

  async execute(command: RestockStockCommand): Promise<void> {
  const quantity = Quantity.create(command.quantity);

  const stock = await this.stockRepository.findByProductAndLocation(
    command.productId,
    command.locationId,
  );

  if (stock) {
    stock.restock(quantity);
  } else {
    const newStock = RestockStockDomainMapper.toDomain(command);
    Stock.create(newStock.getProductId(), newStock.getLocationId(), quantity);

    await this.stockRepository.save(newStock);
    //shof lw ht fire event
    return;
  }

  await this.stockRepository.save(stock);
  return ;
}
}
