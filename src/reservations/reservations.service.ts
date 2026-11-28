import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Reservation } from '../entities/reservation.entity.js';
import { Repository } from 'typeorm';
import { Food } from '../entities/food.entity.js';
import { CreateReservationDto } from './dto/create.dto.js';
import { UpdateReservationDto } from './dto/update.dto.js';

@Injectable()
export class ReservationsService {
    constructor(
        @InjectRepository(Reservation)
        private reservationRepository: Repository<Reservation>,

        @InjectRepository(Food)
        private foodRepository: Repository<Food>,
    ) {}

    findAll() {
        return this.reservationRepository.find({
            relations: {
                food: true,
            },
        });
    }

    async findOne(id: number) {
        const reservation = await this.reservationRepository.findOne({
            where: { id },
            relations: {
                food: true,
            },
        });

        if (!reservation) {
            throw new NotFoundException('Reservation tidak ditemukan');
        }

        return reservation;
    }

    async create(createReservationDto: CreateReservationDto) {
        const food = await this.foodRepository.findOneBy({
            id: createReservationDto.foodId,
        });

        if (!food) {
            throw new NotFoundException('Food tidak ditemukan');
        }

        if (food.stock < createReservationDto.quantity) {
            throw new BadRequestException('Stok makanan tidak mencukupi');
        }

        const totalPrice =
            Number(food.discountPrice) * createReservationDto.quantity;

        food.stock -= createReservationDto.quantity;
        await this.foodRepository.save(food);

        const reservation = this.reservationRepository.create({
            customerName: createReservationDto.customerName,
            quantity: createReservationDto.quantity,
            totalPrice,
            food,
        });

        return this.reservationRepository.save(reservation);
    }

    async update(id: number, updateReservationDto: UpdateReservationDto) {
        const reservation = await this.findOne(id);

        Object.assign(reservation, updateReservationDto);

        return this.reservationRepository.save(reservation);
    }

    async remove(id: number) {
        const reservation = await this.findOne(id);

        await this.reservationRepository.remove(reservation);

        return { message: 'Reservation berhasil dihapus' };
    }
}
