import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

import { ApproveQuotationWorkflow } from "./workflow/quotation-approval/application/approve-quotation.workflow";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Initialize NestJS modules and lifecycle hooks.
  // CQRS discovers and registers command handlers here.
  await app.init();

  // Resolve and execute the workflow.
 const workflow = app.get(ApproveQuotationWorkflow);

await workflow.execute({
  quotationId: "01a1aac5-94ef-7439-86d5-7f1f6f79588d",
  parts: [
    {
      productId: "550e8400-e29b-41d4-a716-446655440000",
      locationId: "650e8400-e29b-41d4-a716-446655440000",
      quantity: 2,
    },
  ],
});

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();