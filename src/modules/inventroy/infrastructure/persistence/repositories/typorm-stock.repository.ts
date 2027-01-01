import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, EntityManager } from "typeorm";

import { Stock } from "../../../domain/entities/stock";
import { StockEntity } from "../entities/stock.orm-entity";
import { StockMapper } from "../mappers/stock.mapper";
import { StockRepository } from "../../../domain/repositories/stock.repository";

@Injectable()
export class TypeOrmStockRepository implements StockRepository {
  private readonly repository: Repository<StockEntity>;

  constructor(manager: EntityManager) {
    this.repository = manager.getRepository(StockEntity);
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

  async findForUpdate(
    productId: string,
    locationId: string,
  ): Promise<Stock | null> {
    const record = await this.repository
      .createQueryBuilder("stock")
      .setLock("pessimistic_write")
      .where("stock.productId = :productId", {
        productId: productId,
      })
      .andWhere("stock.locationId = :locationId", {
        locationId: locationId,
      })
      .getOne();

    if (!record) return null;

    return StockMapper.toDomain(record);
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
      .setParameter("quantity", quantity)
      .execute();

    return result.affected === 1;
  }

  async save(stock: Stock): Promise<void> {
    const model = StockMapper.toPersistence(stock);

    await this.repository.save(model);
  }

  async release(
    productId: string,
    locationId: string,
    quantity: number,
  ): Promise<void> {
    await this.repository
      .createQueryBuilder()
      .update(StockEntity)
      .set({
        reserved: () => '"reserved" - :quantity',
      })
      .where('"product_id" = :productId', {
        productId: productId,
      })
      .andWhere('"location_id" = :locationId', {
        locationId: locationId,
      })
      .setParameter("quantity", quantity)
      .execute();
  }
}
