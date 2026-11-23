import { Inject } from "@nestjs/common";
import { CommandHandler, ICommandHandler ,EventBus} from "@nestjs/cqrs";
import { Uuid } from "@nestjstools/domain-driven-starter";

import {
  CreateQuotationCommand,
  ResolvedQuotationLineInput,
} from "./create-quotation.command";
import { Quotation } from "../../../../domain/aggregate/quotation";
import { QuotationLineFactory } from "../../../../domain/factories/quotation-line.factory";
import { CreateQuotationLineMapper } from "./create-quotation-line.mapper";
import { Discount } from "../../../../domain/value-object/discount";
import {
  QUOTATION_REPOSITORY,
  QuotationRepository,
} from "../../../../domain/repositories/quotation.repository";
import { Quantity } from "src/modules/quotation/domain/value-object/quantity";
import { Amount } from "src/modules/quotation/domain/value-object/amount";

@CommandHandler(CreateQuotationCommand)
export class CreateQuotationHandler implements ICommandHandler<CreateQuotationCommand> {
  constructor(
    @Inject(QUOTATION_REPOSITORY)
    private readonly quotationRepository: QuotationRepository,
    private readonly quotationLineFactory: QuotationLineFactory,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateQuotationCommand): Promise<Quotation> {
    //check if customerId and vehicleId are exist
    // const customer = await this.customerRepository.findById(command.customerId);
    // const vehicle = await this.vehicleRepository.findById(command.vehicleId);
    //check if customer owns the vehicle
    //check if part or service exists in the catalog
    // retrieve part or service information from the catalog to get the name and selling price

    const quotation = Quotation.create(
      Uuid.generate(),
      Uuid.fromString(command.customerId),
      Uuid.fromString(command.vehicleId),
      Discount.create(command.discount ?? 0),
      new Date(),
    );
    const resolvedLines: ResolvedQuotationLineInput[] = [];

    for (const input of command.lines) {
      switch (input.type) {
        case "PART": {
          // const part = await this.catalogReader.findPartById(input.partId);
          const part = { name: "Temporary Part", sellingPrice: 100 }; // Placeholder for part retrieval logic
          if (!part) {
            throw new Error("Part not found");
          }

          resolvedLines.push({
            type: "PART",
            partId: input.partId,
            name: part.name,
            quantity: input.quantity,
            unitPrice: part.sellingPrice,
          });

          break;
        }

        case "SERVICE": {
          // const service = await this.catalogReader.findServiceById(input.serviceId);
          const service = { name: "Temporary Service", sellingPrice: 200 }; // Placeholder for service retrieval logic

          if (!service) {
            throw new Error("Service not found");
          }

          resolvedLines.push({
            type: "SERVICE",
            serviceId: input.serviceId,
            name: service.name,
            unitPrice: service.sellingPrice,
          });

          break;
        }
      }
    }

    for (const input of resolvedLines) {
      const params = CreateQuotationLineMapper.toDomainParams(input);
      const line = this.quotationLineFactory.create(params);
      quotation.addLine(line);
    }

    await this.quotationRepository.save(quotation);
    this.eventBus.publish(quotation.popRecordedEvents());


    return quotation;
  }
}
