import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Uuid } from '@nestjstools/domain-driven-starter';

import { Quotation } from '../../../domain/aggregate/quotation';
import { QuotationRepository } from '../../../domain/repositories/quotation.repository';

import { QuotationEntity } from '../entities/quotation.orm-entity';
import { QuotationLineEntity } from '../entities/quotation-line.orm-entity';
import { QuotationMapper } from '../mappers/quotation.mapper';

@Injectable()
export class TypeOrmQuotationRepository
  implements QuotationRepository
{
  constructor(private readonly dataSource: DataSource) {}

  async save(quotation: Quotation): Promise<void> {
    const persistence = QuotationMapper.toPersistence(quotation);

    await this.dataSource.transaction(async (manager) => {
      await manager.save(QuotationEntity, persistence.quotation);

      if (persistence.lines.length > 0) {
        await manager.save(
          QuotationLineEntity,
          persistence.lines,
        );
      }
    });
  }

  async findById(id: Uuid): Promise<Quotation | null> {
    const quotationRepository =
      this.dataSource.getRepository(QuotationEntity);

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