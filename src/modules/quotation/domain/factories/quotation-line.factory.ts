import { PartQuotationLine } from '../entities/part-quotation-line';
import { QuotationLine } from '../entities/BaseQuotationLine';
import { ServiceQuotationLine } from '../entities/service-quotation-line';
import { CreateQuotationLineParams } from '../types/create-quotation.type';
import { Quantity } from '../value-object/quantity';
import { Amount } from '../value-object/amount';
import { Uuid } from "@nestjstools/domain-driven-starter";

export class QuotationLineFactory {

  create(input: CreateQuotationLineParams): QuotationLine {
    switch (input.type) {
      case 'PART':
        return new PartQuotationLine(
          Uuid.generate(),
          input.partId,
          input.name,
          input.unitPrice,
          input.quantity,
          "PART"
        );

      case 'SERVICE':
        return new ServiceQuotationLine(
          Uuid.generate(),
          input.serviceId,
          input.name,
          "SERVICE",
          input.unitPrice,
        );
          
      default:
        throw new Error(`Unsupported quotation line type`);
    }
  }
}