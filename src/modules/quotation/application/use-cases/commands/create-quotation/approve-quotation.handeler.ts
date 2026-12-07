import { CommandHandler } from "@nestjs/cqrs";
import { ApproveQuotationCommand } from "./approve-quotation.command";

@CommandHandler(ApproveQuotationCommand)
export class ApproveQuotationHandler {
  async execute(command: ApproveQuotationCommand): Promise<void> {
    // Implement the logic to approve the quotation here
    //update quotation status to approved
    //fire event to trigger the reservation process
    //
    console.log(`Approving quotation with ID: ${command.quotationId}`);
    
  }

}

//approve quoation is a separte task 
// quoatation approval returns the result of the reservation process, which can be success or failure.
