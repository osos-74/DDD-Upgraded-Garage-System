import { Injectable } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';

import { QuotationApi } from './quotation-api.port';
import { ApproveQuotationCommand } from '../application/use-cases/approve-quotation/commands/approve-quotation.command';

@Injectable()
export class QuotationApiAdapter implements QuotationApi {
  constructor(private readonly commandBus: CommandBus) {}

  async approve(quotationId: string): Promise<void> {
    await this.commandBus.execute(
      new ApproveQuotationCommand(quotationId),
    );
  }
}