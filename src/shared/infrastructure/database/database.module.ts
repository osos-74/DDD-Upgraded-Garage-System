import { Global, Module } from "@nestjs/common";

import { TRANSACTION_RUNNER } from "../../application/ports/transaction-runner.port";

import { TypeOrmTransactionStorage } from "./typeorm/typeorm-transaction.storage";
import { TypeOrmTransactionRunner } from "./typeorm/typeorm-transaction.runner";
import { TransactionDemoService } from "./typeorm/transacion-demo.service";

@Global()
@Module({
  providers: [
    // Stores the current transaction context using AsyncLocalStorage
    TypeOrmTransactionStorage,

    // Creates TypeORM transactions and stores their context
    TypeOrmTransactionRunner,

    // Exposes the runner through the application-level port
    {
      provide: TRANSACTION_RUNNER,
      useExisting: TypeOrmTransactionRunner,
    },

    // Temporary service for verifying the implementation
    TransactionDemoService,
  ],
  exports: [
    TypeOrmTransactionStorage,
    TRANSACTION_RUNNER,
  ],
})
export class DatabaseModule {}