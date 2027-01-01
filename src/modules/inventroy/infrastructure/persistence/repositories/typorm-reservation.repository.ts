import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ReservationRepository } from 'src/modules/inventroy/domain/repositories/reservation.repository';
import { Repository } from 'typeorm';
import { ReservationOrmEntity } from '../entities/reservation.orm-entity';
import { Reservation } from 'src/modules/inventroy/domain/entities/reservation';
import { ReservationMapper } from '../mappers/reservation.mapper';
import {EntityManager} from 'typeorm'
@Injectable()
export class TypeOrmReservationRepository
  implements ReservationRepository
{
   private readonly repository: Repository<ReservationOrmEntity>;

  constructor(manager: EntityManager) {
    this.repository = manager.getRepository(
      ReservationOrmEntity
    );
  }
    

  async save(reservation: Reservation): Promise<string> {
    const entity = ReservationMapper.toPersistence(reservation);
     console.log('Reservation ID:', entity.id);
  console.log('Mapped lines:', entity.lines);
  console.log('Lines count:', entity.lines?.length);


    await this.repository.save(entity);
    return entity.id;
  }

  async findById(id: string): Promise<Reservation | null> {
    const entity = await this.repository.findOne({
      where: {
        id: id,
      },
      relations: {
        lines: true,
      },
    });

    if (!entity) return null;

    return ReservationMapper.toDomain(entity);
  }

  async cancel(reservation: Reservation): Promise<void> {
    
    return;
  }

   async edit(reservation: Reservation): Promise<void> {
    return;
  }
}