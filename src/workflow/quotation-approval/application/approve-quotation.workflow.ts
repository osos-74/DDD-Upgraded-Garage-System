import { Inject, Injectable } from "@nestjs/common";

import { TRANSACTION_RUNNER } from "../../../shared/application/ports/transaction-runner.port";
import { TransactionRunner } from "../../../shared/application/ports/transaction-runner.port";

import { INVENTORY_API } from "../../../modules/inventroy/public/inventory-api";
import { InventoryReservationPort } from "../../../modules/inventroy/public/inventory-api";

import { QUOTATION_API } from "../../../modules/quotation/public/quotation-api.port";
import { QuotationApi } from "src/modules/quotation/public/quotation-api.port";

@Injectable()
export class ApproveQuotationWorkflow {
  constructor(
    @Inject(TRANSACTION_RUNNER)
    private readonly transactionRunner: TransactionRunner,

    @Inject(INVENTORY_API)
    private readonly InventoryReservationPort: InventoryReservationPort,

    @Inject(QUOTATION_API)
    private readonly QuotationApi: QuotationApi,
  ) {}

  async execute(input: {
    quotationId: string;
    parts: {
      productId: string;
      locationId: string;
      quantity: number;
    }[];
  }): Promise<void> {
    const inTransactoinAsynOperations = async () => {
      await this.InventoryReservationPort.reserve(input.parts);
      await this.QuotationApi.approve(input.quotationId);
    };

    await this.transactionRunner.run(inTransactoinAsynOperations);
  }
}
