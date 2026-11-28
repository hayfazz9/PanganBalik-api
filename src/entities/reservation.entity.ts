import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Food } from "./food.entity.js";

export enum ReservationStatus {
    PENDING = 'pending',
    CONFIRMED = 'confirmed',
    PICKED_UP = 'picked_up',
    CANCELLED = 'cancelled',
}

@Entity('reservations')
export class Reservation {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    customerName: string;

    @Column()
    quantity: number;

    @Column('decimal', { precision: 10, scale: 2 })
    totalPrice: number;

    @Column({
        type: 'enum',
        enum: ReservationStatus,
        default: ReservationStatus.PENDING,
    })
    status: ReservationStatus;

    @ManyToOne(() => Food )
    food: Food;

    @CreateDateColumn()
    createdAt: Date;
}