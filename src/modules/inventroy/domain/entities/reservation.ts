
import { AggregateRoot, Uuid } from "@nestjstools/domain-driven-starter";
import { ReservationLine } from "./reservation-lines";

export enum ReservationStatus {
  ACTIVE = 'ACTIVE',
  PARTIALLY_CONSUMED = 'PARTIALLY_CONSUMED',
  CONSUMED = 'CONSUMED',
  CANCELLED = 'CANCELLED',
}

export class Reservation extends AggregateRoot {
  private lines: ReservationLine[];
  private status: ReservationStatus;

  private constructor(
    id: Uuid,
    lines: ReservationLine[],
    status: ReservationStatus 
  ) {
    super(id);
    this.lines = lines;
    this.status = status;
  }

  static create(
    id: Uuid,
    status: ReservationStatus = ReservationStatus.ACTIVE,
  ): Reservation {
    return new Reservation(id, [], status);
  }

  cancel(): Promise<void> {
    // Implementation for canceling the reservation
    if(this.status === ReservationStatus.CONSUMED) {
      throw new Error("Cannot cancel a fully consumed reservation");
    }
    
    this.status = ReservationStatus.CANCELLED;
    
    return Promise.resolve();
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

  getLine(productId: Uuid): ReservationLine {
    const line = this.lines.find(
      (item) =>
        item.productId.toString() === productId.toString(),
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
): Reservation {
  return new Reservation(id, lines, status);
}
}
