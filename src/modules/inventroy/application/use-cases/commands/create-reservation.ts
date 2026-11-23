//what does the reservation needs
    //list of {productId,locationId,Quantity}
export type ReservationLineCommand ={
  
    readonly productId: string,
    readonly locationId: string,
    readonly quantity: number,

}

export class CreateReservation {
  constructor(
   public readonly reservationLine:ReservationLineCommand[]
  ) {}
}
