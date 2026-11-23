import { CreateQuotationLineInput, ResolvedQuotationLineInput } from './create-quotation.command';
import { CreateQuotationLineParams } from '../../../../domain/types/create-quotation.type';
import { Amount } from '../../../../domain/value-object/amount';
import { Quantity } from '../../../../domain/value-object/quantity';
import {Uuid} from "@nestjstools/domain-driven-starter";
export class CreateQuotationLineMapper {
  static toDomainParams(
    input: ResolvedQuotationLineInput,
  ): CreateQuotationLineParams {
    switch (input.type) {
      case 'PART':
        return {
          type: 'PART',
          partId:Uuid.fromString(input.partId),
          name: input.name,
          quantity: Quantity.create(input.quantity),
          unitPrice: Amount.create(input.unitPrice),
        };

      case 'SERVICE':
        return {
          type: 'SERVICE',
          serviceId: Uuid.fromString(input.serviceId),
          name: input.name,
          unitPrice: Amount.create(input.unitPrice),
        };
    }
  }
}