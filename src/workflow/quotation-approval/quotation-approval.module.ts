import { Module } from "@nestjs/common";

import { InventoryModule } from "../../modules/inventroy/inventory.module";
import { ApproveQuotationWorkflow } from "./application/approve-quotation.workflow";
import { QuotationModule } from "src/modules/quotation/quotation.module";

@Module({
  imports: [InventoryModule, QuotationModule],
  providers: [ApproveQuotationWorkflow],
  exports: [ApproveQuotationWorkflow],
})
export class QuotationApprovalModule {}
