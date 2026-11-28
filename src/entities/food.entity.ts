import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Merchant } from "./merchant.entity.js";

@Entity('foods')
export class Food {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    name: string;
    
    @Column('decimal', { precision: 10, scale: 2 })
    originalPrice: number;
    
    @Column('decimal', { precision: 10, scale: 2 })
    discountPrice: number;
    
    @Column()
    stock: number;
    
    @Column()
    pickupTime: string;
    
    @ManyToOne(() => Merchant)
    merchant: Merchant;
    
    @CreateDateColumn()
    createdAt: Date;
    
    @UpdateDateColumn()
    updatedAt: Date;
}