
import { AggregateRoot, Uuid } from "@nestjstools/domain-driven-starter";
import { ReservationLine } from "./reservation-lines";
import { StockAllocation } from "../value-object/stock-allocation";

export enum ReservationStatus {
  ACTIVE = 'ACTIVE',
  PARTIALLY_CONSUMED = 'PARTIALLY_CONSUMED',
  CONSUMED = 'CONSUMED',
  CANCELLED = 'CANCELLED',
}

export class Reservation extends AggregateRoot {
  private lines: ReservationLine[];
  private status: ReservationStatus;
  // private version: number;

  private constructor(
    id: Uuid,
    lines: ReservationLine[],
    status: ReservationStatus ,
    // version: number
  ) {
    super(id);
    this.lines = lines;
    this.status = status;
    // this.version = version;

  }

  static create(
    id: Uuid,
    status: ReservationStatus = ReservationStatus.ACTIVE,
  ): Reservation {
    return new Reservation(id, [], status/*,1*/);
  }

  cancel(): StockAllocation[] {
    // Implementation for canceling the reservation
        if(this.status === ReservationStatus.CANCELLED)
           return [];
    if(this.status === ReservationStatus.CONSUMED) {
      throw new Error("Cannot cancel a fully consumed reservation");
    }
    // ask reservation line to provide stock allocation for remaining quantity
    const allocations: StockAllocation[] = [];
    for (const line of this.lines) {
      allocations.push(...line.getRemainingAllocation());
      line.release();
    }
    //mark reservation as released
    this.status = ReservationStatus.CANCELLED;
    //return allocation
  
    return allocations;
  }



  getStatus(): ReservationStatus {
    return this.status;
  }



  getLines(): readonly ReservationLine[] {
    return [...this.lines];
  }

  addLine(line: ReservationLine): void {
   const alreadyExists = this.lines.some(
  (existing) =>
    existing.productId.toString() === line.productId.toString() &&
    existing.locationId.toString() === line.locationId.toString(),
);

    if (alreadyExists) {
      throw new Error("Product already exists in reservation");
    }

    this.lines.push(line);
  }

  getLine(productId: Uuid, locationId: Uuid): ReservationLine {
    const line = this.lines.find(
      (item) =>
        item.productId.toString() === productId.toString() &&
        item.locationId.toString() === locationId.toString(),
    );

    if (!line) {
      throw new Error("Product not found in reservation");
    }

    return line;
  }



  static reconstitute(
  id: Uuid,
  lines: ReservationLine[],
  status: ReservationStatus,
  // version: number
): Reservation {
  return new Reservation(id, lines, status/*,version*/);
}
}
