// import { Inject } from "@nestjs/common";
// import { CommandHandler, ICommandHandler ,EventBus} from "@nestjs/cqrs";
// import { Uuid } from "@nestjstools/domain-driven-starter";
// import { ConsumeInventoryCommand } from "../commands/consume-inventory";
// import {StockBalance} from "../../../domain/entities/stock";


// @CommandHandler(ConsumeInventoryCommand)
// export class ConsumeInventoryHandler implements ICommandHandler<ConsumeInventoryCommand> {
 

//   async execute(command: ConsumeInventoryCommand): Promise<void> {

//     //check if jobOrderId and productId are exist
//     // const jobOrder = await this.jobOrderRepository.findById(command.jobOrderId);
//     // const product = await this.productRepository.findById(command.productId);
//     //check if reservationId provided and if it exists
//     // if exist consume the reserved quantity from the reservation and update the stock balance accordingly
//     if(command.source.type === "RESERVATION"){
//       // const reservation = await this.reservationRepository.findById(command.source.reservationId);
//       // const reservationLine = reservation.getLine(command.productId);
//         // const allocated = reservationLine.getAllocations().find(a => a.locationId.toString() === command.source.reservationId);
//         stockBalance.consumeReserved(command.quantity);
    

//     await this.quotationRepository.save(quotation);
//     this.eventBus.publish(quotation.popRecordedEvents());


//     return quotation;
//   }
// }
