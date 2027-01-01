import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { TransactionRunner } from "../../../application/ports/transaction-runner.port";
import { TypeOrmTransactionStorage } from "./typeorm-transaction.storage";

@Injectable()
export class TypeOrmTransactionRunner implements TransactionRunner {
  constructor(
    private readonly dataSource: DataSource,
    private readonly storage: TypeOrmTransactionStorage,
  ) {}

  async run<T>(operation: () => Promise<T>): Promise<T> {
  const existingManager = this.storage.getContext();

  // A transaction already exists: join it.
  if (existingManager) {
    return operation();
  }

  // No transaction exists: create a new one.
  //transaction takes a function that would be wrapped in a transaction and returns a promise that resolves to the result of that function.
  /*
    transaction signature is (runInTransaction: (entityManager: EntityManager) => Promise<T>)
    the transaction needs a callback function that accepts an entity manager as an argument and returns a promise
    it is just like this 
    fn(callback:(n:number) => void)
    fn((n)=>console.log(n))
   */
  return this.dataSource.transaction( async (manager) => {return this.storage.run(manager, operation);}) ;

}
/*
transaction(callback)
  inside transaction
  create manager

*/
}

