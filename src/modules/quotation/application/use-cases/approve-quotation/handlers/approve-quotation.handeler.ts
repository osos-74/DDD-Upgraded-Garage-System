import { CommandHandler, ICommandHandler} from "@nestjs/cqrs";
import { ApproveQuotationCommand } from "../commands/approve-quotation.command";
import { QUOTATION_REPOSITORY } from "src/modules/quotation/domain/repositories/quotation.repository";
import {QuotationRepository} from "../../../../domain/repositories/quotation.repository"
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Uuid } from '@nestjstools/domain-driven-starter';



@CommandHandler(ApproveQuotationCommand)
@Injectable()
export class ApproveQuotationHandler
  implements ICommandHandler<ApproveQuotationCommand>
{
  constructor(
    @Inject(QUOTATION_REPOSITORY)
    private readonly quotationRepository: QuotationRepository,
  ) {}

  async execute(command: ApproveQuotationCommand): Promise<void> {
    const quotationId = Uuid.fromString(command.quotationId);

    const quotation = await this.quotationRepository.findById(quotationId);

    if (!quotation) {
      throw new Error(
        `Quotation ${command.quotationId} not found`,
      );
    }

    quotation.approve();

    await this.quotationRepository.save(quotation);
  }
}