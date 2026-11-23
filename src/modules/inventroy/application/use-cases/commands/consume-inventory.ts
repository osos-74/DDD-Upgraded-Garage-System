import { Quantity } from "../../../domain/value-object/quantity";


export class ConsumeInventoryCommand {
  public readonly productId!: string;
  public readonly quantity!: number;

  source!:
    | {
        type: "RESERVATION";
        reservationId: string;
      }
    | {
        type: "AVAILABLE";
        locationId: string;
      };
}

