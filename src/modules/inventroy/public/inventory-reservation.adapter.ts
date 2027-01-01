import { Injectable } from "@nestjs/common";
import { InventoryReservationPort, ReserveStockRequest } from "./inventory-api";
import { CreateReservation } from "../application/use-cases/commands/create-reservation";
import { CommandBus } from "@nestjs/cqrs";

@Injectable()
export class InventoryReservationAdapter implements InventoryReservationPort {
  constructor(private readonly commandBus: CommandBus) {}

  async reserve(request: ReserveStockRequest[],transactionManager?: any): Promise<string> {
    return await this.commandBus.execute(
      new CreateReservation(
        request.map((line) => ({
          productId: line.productId,
          locationId: line.locationId,
          quantity: line.quantity,
        })),
      ),
    );
  }
}
