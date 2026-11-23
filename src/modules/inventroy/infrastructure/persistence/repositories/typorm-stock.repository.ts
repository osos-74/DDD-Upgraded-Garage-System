import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,EntityManager } from 'typeorm';

import { Stock } from '../../../domain/entities/stock';
import { StockEntity } from '../entities/stock.orm-entity';
import { StockMapper } from '../mappers/stock.mapper';
import { StockRepository } from '../../../domain/repositories/stock.repository';

@Injectable()
export class TypeOrmStockRepository implements StockRepository {
 private readonly repository: Repository<StockEntity>;

  constructor(manager: EntityManager) {
    this.repository = manager.getRepository(
      StockEntity,
    );
  }

  async findByProductAndLocation(
    productId: string,
    locationId: string,
  ): Promise<Stock | null> {
    const model = await this.repository.findOne({
      where: {
        productId,
        locationId,
      },
    });

    return model ? StockMapper.toDomain(model) : null;
  }

  async allocate(
  productId: string,
  locationId: string,
  quantity: number,
): Promise<boolean> {
  const result = await this.repository
    .createQueryBuilder()
    .update(StockEntity)
    .set({
      reserved: () => '"reserved" + :quantity',
    })
    .where('"product_id" = :productId', {
      productId: productId,
    })
    .andWhere('"location_id" = :locationId', {
      locationId: locationId,
    })
    .andWhere('"on_hand" - "reserved" >= :quantity', {
      quantity: quantity,
    })
    .setParameter('quantity', quantity)
    .execute();

  return result.affected === 1;
}

  async save(stock: Stock): Promise<void> {
    const model = StockMapper.toPersistence(stock);

    await this.repository.save(model);
  }
}