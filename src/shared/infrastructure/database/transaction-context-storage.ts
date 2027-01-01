// import { Injectable } from "@nestjs/common";
// import { AsyncLocalStorage } from "node:async_hooks";
// import { EntityManager } from "typeorm";

// import {
//   TransactionRunner,
// } from "../../application/ports/transaction-runner.port";

export interface TransactionContextStorage<TContext> {
  run<T>(
    context: TContext,
    operation: () => Promise<T>,
  ): Promise<T>;

  getContext(): TContext | undefined;
}