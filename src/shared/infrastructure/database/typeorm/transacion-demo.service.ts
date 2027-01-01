import { Inject, Injectable } from "@nestjs/common";

import { TRANSACTION_RUNNER } from "../../../application/ports/transaction-runner.port";
import { TransactionRunner } from "../../../application/ports/transaction-runner.port";
import { TypeOrmTransactionStorage } from "./typeorm-transaction.storage";

@Injectable()
export class TransactionDemoService {
  constructor(
    @Inject(TRANSACTION_RUNNER)
    private readonly runner: TransactionRunner,

    private readonly storage: TypeOrmTransactionStorage,
  ) {}



  async execute() {
    console.log("Before transaction:", this.storage.getContext());

    await this.runner.run(async () => {
      console.log("Inside transaction:", !!this.storage.getContext());

      await this.someNestedOperation();
    });

    console.log("After transaction:", this.storage.getContext());
  }

  private async someNestedOperation() {
    console.log(
      "Inside nested operation:",
      !!this.storage.getContext(),
    );
  }
}