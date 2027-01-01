import { AggregateRoot, Uuid } from "@nestjstools/domain-driven-starter";
import {
  // QuotationRejected,
  // QuotationApproved,
  QuotationCreatedEvent,
} from "../events/quotation-created.event";
import { QuotationApprovedEvent } from "../events";
import { QuotationLine } from "../entities/BaseQuotationLine";
import { QuotationState } from "../value-object/quotationState";
import { Amount } from "../value-object/amount";
import { Discount } from "../value-object/discount";
import { QuotationCannotBeModifiedError } from "./errors/quotationCanNotBeModifiedError";
import { QuotationCannotBeApprovedError } from "./errors/quotationCanNotBeApprovedError";
import {PartQuotationLine} from '../entities/part-quotation-line'
import { QuotationPartRequirement } from "../types/QuotationPartRequirment";

export class Quotation extends AggregateRoot {
  private constructor(
    id: Uuid,
    private readonly customerId: Uuid,
    private readonly vehicleId: Uuid,
    private readonly createdAt: Date,
    private state: QuotationState,
    private lines: QuotationLine[],
    private discount: Discount,
  ) {
    super(id);
  }

  /*********** getters ***********/
  public getId(): Uuid {
    return this.id;
  }

  public getCustomerId(): Uuid {
    return this.customerId;
  }

  public getVehicleId(): Uuid {
    return this.vehicleId;
  }

  public getCreatedAt(): Date {
    return this.createdAt;
  }

  public getState(): QuotationState {
    return this.state;
  }

  public getLines(): readonly QuotationLine[] {
    return [...this.lines];
  }

  public getDiscount(): Discount {
    return this.discount;
  }

 getPartRequirements(): QuotationPartRequirement[] {
  return this.lines
    .filter(
      (line): line is PartQuotationLine =>
        line instanceof PartQuotationLine,
    )
    .map(line => ({
      productId: line.getId(),
      quantity: line.getQuantity(),
    }));
}

  public static create(
    id: Uuid,
    customerId: Uuid,
    vehicleId: Uuid,
    discount: Discount,
    now: Date,
  ): Quotation {
    const quotation = new Quotation(
      id,
      customerId,
      vehicleId,
      now,
      QuotationState.DRAFT,
      [],
      discount,
    );

    quotation.recordEvent(
      new QuotationCreatedEvent(
        id.toString(),
        customerId.toString(),
        vehicleId.toString(),
        now,
      ),
    );

    return quotation;
  }

  static reconstitute(
    id: Uuid,
    customerId: Uuid,
    vehicleId: Uuid,
    createdAt: Date,
    state: QuotationState,
    lines: QuotationLine[],
    discount: Discount,
  ): Quotation {
    return new Quotation(
      id,
      customerId,
      vehicleId,
      createdAt,
      state,
      lines,
      discount,
    );
  }

  public addLine(line: QuotationLine): void {
    if (this.state !== QuotationState.DRAFT) {
      throw new QuotationCannotBeModifiedError(this.state);
    }

    this.lines.push(line);
  }
  public removeLine(line: QuotationLine): void {
    if (this.state !== QuotationState.DRAFT) {
      throw new QuotationCannotBeModifiedError(this.state);
    }

    this.lines.push(line);
  }

  public approve(): void {
    if (this.state !== QuotationState.DRAFT) {
      throw new QuotationCannotBeApprovedError(this.state);
    }

    if (this.lines.length === 0) {
      throw new QuotationCannotBeApprovedError(
        "Quotation must have at least one line",
      );
    }

    this.state = QuotationState.APPROVED;
    this.recordEvent(
      new QuotationApprovedEvent(this.id.toString(), new Date()),
    );
  }

  // public applyDiscount(discount: Discount): void {
  //   this.assertCanModifyItems();
  //   this.discount = discount;
  //   const subTotal = this.calculateSubtotal();
  //   const discountedTotal = discount.applyTo(subTotal);
  //   }

  //   public calculateSubtotal(): Amount {
  //     return this.lines.reduce(
  //       (total, line) => total.add(line.getTotal()),
  //       Amount.create(0),
  //     );
  //   }

  public canModifyItems(): boolean {
    return this.state === QuotationState.DRAFT;
  }
  private assertCanModifyItems(): void {
    if (!this.canModifyItems()) {
      throw new QuotationCannotBeModifiedError(this.state);
    }
  }

  public isValidQuotationState(value: string): value is QuotationState {
    return Object.values(QuotationState).includes(value as QuotationState);
  }
}
