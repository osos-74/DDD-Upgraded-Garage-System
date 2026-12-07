import { Reservation } from '../entities/reservation';

export const RESERVATION_REPOSITORY = Symbol('RESERVATION_REPOSITORY');


export interface ReservationSnapshot {
  reservation: Reservation;
  version: number;
}

export interface ReservationRepository {
  findById(
    id: string
  ): Promise<Reservation | null>;
  
  save(reservation: Reservation): Promise<string>;

  cancel(reservation: Reservation): Promise<void>;

  edit(reservation: Reservation): Promise<void>;
}
