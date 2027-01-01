import { OnEvent } from "@nestjs/event-emitter";
import { QuotationApprovedEvent } from "../../../quotation/application/events/quotation-approved.event";
import { InventoryReservationPort,INVENTORY_API,ReserveStockRequest } from "../../public/inventory-api";
import { Inject, Injectable } from "@nestjs/common"
import { Uuid } from "@nestjstools/domain-driven-starter";

@Injectable()

export class QuotationApprovedEventHandler {
  constructor(
    @Inject(INVENTORY_API)
    private readonly InventoryReservationPort: InventoryReservationPort,
  ) {}

  @OnEvent(QuotationApprovedEvent.EVENT, {
    suppressErrors: false,
  })
  async handle(event: QuotationApprovedEvent): Promise<void> {
    console.log("Inventory Listened to the Quotation Approved Event")
  await this.InventoryReservationPort.reserve(
    event.parts.map(part => ({
      productId: part.productId,
      locationId:"550e8400-e29b-41d4-a716-446655440000",
      quantity: part.quantity,
    })),
  );
  throw new Error("couldnt reserve parts...Inventory says!")
}
}
