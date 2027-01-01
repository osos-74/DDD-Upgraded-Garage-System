import { Injectable } from "@nestjs/common";
import { AsyncLocalStorage } from "node:async_hooks";
import { EntityManager } from "typeorm";

import { TransactionContextStorage } from "../transaction-context-storage";

@Injectable()
export class TypeOrmTransactionStorage
  implements TransactionContextStorage<EntityManager>
{
  private readonly storage = new AsyncLocalStorage<EntityManager>();

  run<T>(
    context: EntityManager,
    operation: () => Promise<T>,
  ): Promise<T> {
    return this.storage.run(context, operation);
  }

  getContext(): EntityManager | undefined {
    return this.storage.getStore();
  }
}