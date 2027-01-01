import { Injectable } from "@nestjs/common";
import { DataSource,EntityManager } from "typeorm";
import { Uuid } from "@nestjstools/domain-driven-starter";

import { Quotation } from "../../../domain/aggregate/quotation";
import { QuotationRepository } from "../../../domain/repositories/quotation.repository";

import { QuotationEntity } from "../entities/quotation.orm-entity";
import { QuotationLineEntity } from "../entities/quotation-line.orm-entity";
import { QuotationMapper } from "../mappers/quotation.mapper";
import { TypeOrmTransactionStorage } from "../../../../../shared/infrastructure/database/typeorm/typeorm-transaction.storage";

@Injectable()
export class TypeOrmQuotationRepository implements QuotationRepository {
  constructor(
    private readonly dataSource: DataSource,
    private readonly transactionStorage: TypeOrmTransactionStorage,
  ) {}

  async save(quotation: Quotation): Promise<void> {
  const persistence = QuotationMapper.toPersistence(quotation);

  const existingManager = this.transactionStorage.getContext();

  const persist = async (manager: EntityManager) => {
    await manager.save(QuotationEntity, persistence.quotation);

    if (persistence.lines.length > 0) {
      await manager.save(QuotationLineEntity, persistence.lines);
    }
  };

  if (existingManager) {
    await persist(existingManager);
    return;
  }

  await this.dataSource.transaction(persist);
}

  async findById(id: Uuid): Promise<Quotation | null> {
    const quotationRepository = this.dataSource.getRepository(QuotationEntity);

    const entity = await quotationRepository.findOne({
      where: { id: id.toString() },
      relations: { lines: true },
    });

    if (!entity) {
      return null;
    }

    return QuotationMapper.toDomain(entity, entity.lines);
  }
}
