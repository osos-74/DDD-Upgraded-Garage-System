import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import {
  TransactionRunner,
  TRANSACTION_RUNNER,
} from "../../../../../../shared/application/ports/transaction-runner.port";
import {
  ApplicationEventPublisher,
  APPLICATION_EVENT_PUBLISHER,
} from "../../../../../../shared/application/events/application-event-publisher";
import { CommandHandler, ICommandHandler } from "@nestjs/cqrs";
import { Uuid } from "@nestjstools/domain-driven-starter";
import { ApproveQuotationEventCommand } from "../commands/approve-quotation.event.command";

import {
  QUOTATION_REPOSITORY,
  QuotationRepository,
} from "../../../../domain/repositories/quotation.repository";

import { QuotationApprovedEvent } from "../../../events/quotation-approved.event";

@CommandHandler(ApproveQuotationEventCommand)
@Injectable()
export class ApproveQuotationViaEventsHandler implements ICommandHandler<ApproveQuotationEventCommand> {
  constructor(
    @Inject(QUOTATION_REPOSITORY)
    private readonly quotationRepository: QuotationRepository,

    @Inject(APPLICATION_EVENT_PUBLISHER)
    private readonly eventPublisher: ApplicationEventPublisher,

    @Inject(TRANSACTION_RUNNER)
    private readonly transactionRunner: TransactionRunner,
  ) {}

  async execute(command: ApproveQuotationEventCommand): Promise<void> {
    await this.transactionRunner.run(async () => {
      const quotationId = Uuid.fromString(command.quotationId);

      const quotation = await this.quotationRepository.findById(quotationId);
      console.log("Quotation: ", quotation);

      if (!quotation) {
        throw new Error(`Quotation ${command.quotationId} not found`);
      }

      quotation.approve();

      const result = await this.quotationRepository.save(quotation);
      console.log("result of saving quotation", result);
      await new Promise((resolve) => setTimeout(resolve, 20000));
      await this.eventPublisher.publish(
        new QuotationApprovedEvent(
          command.quotationId,
          quotation.getPartRequirements().map((line) => ({
            productId: line.productId.toString(),
            quantity: line.quantity.getValue(),
          })),
        ),
      );
    });
  }
}
