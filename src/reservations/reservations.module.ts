import { Module } from '@nestjs/common';
import { ReservationsController } from './reservations.controller.js';
import { ReservationsService } from './reservations.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from '../entities/reservation.entity.js';
import { Food } from '../entities/food.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Reservation, Food])],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}
