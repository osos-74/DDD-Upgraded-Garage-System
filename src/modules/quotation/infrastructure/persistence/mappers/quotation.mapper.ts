import { Uuid } from "@nestjstools/domain-driven-starter";

import { Quotation } from "../../../domain/aggregate/quotation";
import { QuotationLine } from "../../../domain/entities/BaseQuotationLine";
import { PartQuotationLine } from "../../../domain/entities/part-quotation-line";
import { ServiceQuotationLine } from "../../../domain/entities/service-quotation-line";

import { Amount } from "../../../domain/value-object/amount";
import { Discount } from "../../../domain/value-object/discount";
import { Quantity } from "../../../domain/value-object/quantity";
import { QuotationState } from "../../../domain/value-object/quotationState";

import { QuotationEntity } from "../entities/quotation.orm-entity";
import { QuotationLineEntity } from "../entities/quotation-line.orm-entity";
import { QuotationPartRequirement } from "../../../domain/types/QuotationPartRequirment";
export class QuotationMapper {
  static toDomain(
    entity: QuotationEntity,
    lineEntities: QuotationLineEntity[],
  ): Quotation {
    const lines: QuotationLine[] = lineEntities.map((line) => {
      const id = Uuid.fromString(line.id);
      const price = Amount.create(Number(line.unitPrice));

      switch (line.type) {
        case "PART":
          if (line.quantity === null) {
            throw new Error(`Part quotation line ${line.id} has no quantity`);
          }

          return new PartQuotationLine(
            id,
            Uuid.fromString(line.referenceId),
            line.name,
            price,
            Quantity.create(line.quantity),
            "PART",
          );

        case "SERVICE":
          return new ServiceQuotationLine(
            id,
            Uuid.fromString(line.referenceId),
            line.name,
            "SERVICE",
            price,
          );

        default:
          throw new Error(`Unknown quotation line type: ${line.type}`);
      }
    });

    return Quotation.reconstitute(
      Uuid.fromString(entity.id),
      Uuid.fromString(entity.customerId),
      Uuid.fromString(entity.vehicleId),
      entity.createdAt,
      entity.state as QuotationState,
      lines,
      Discount.create(Number(entity.discount)),
    );
  }

  static toPersistence(quotation: Quotation): {
    quotation: QuotationEntity;
    lines: QuotationLineEntity[];
  } {
    const quotationEntity = Object.assign(new QuotationEntity(), {
      id: quotation.id.toString(),
      customerId: quotation.getCustomerId().toString(),
      vehicleId: quotation.getVehicleId().toString(),
      createdAt: quotation.getCreatedAt(),
      state: quotation.getState(),
      discount: quotation.getDiscount().getValue(),
    });

    const lineEntities = quotation.getLines().map((line) => {
      const common = {
        id: line.getId().toString(),
        quotationId: quotation.id.toString(),
        name: line.getName(),
        unitPrice: line.getUnitPrice().getValue(),
      };

      if (line instanceof PartQuotationLine) {
        return Object.assign(new QuotationLineEntity(), {
          ...common,
          type: "PART" as const,
          referenceId: line.getPartId().toString(),
          quantity: line.getQuantity().getValue(),
        });
      }

      if (line instanceof ServiceQuotationLine) {
        return Object.assign(new QuotationLineEntity(), {
          ...common,
          type: "SERVICE" as const,
          referenceId: line.getServiceId().toString(),
          quantity: null,
        });
      }

      throw new Error("Unsupported quotation line subtype");
    });

    return {
      quotation: quotationEntity,
      lines: lineEntities,
    };
  }
}
