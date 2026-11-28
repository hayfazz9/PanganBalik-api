import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Food } from '../entities/food.entity.js';
import { Merchant } from '../entities/merchant.entity.js';
import { CreateFoodDto } from './dto/create.dto.js';
import { UpdateFoodDto } from './dto/update.dto.js';

@Injectable()
export class FoodsService {
    constructor(
        @InjectRepository(Food)
        private foodRepository: Repository<Food>,

        @InjectRepository(Merchant)
        private merchantRepository: Repository<Merchant>,
    ) {}

    findAll() {
        return this.foodRepository.find({
            relations: {
                merchant: true,
            },
        });
    }

    async findOne(id: number) {
        const food = await this.foodRepository.findOne({
            where: { id },
            relations: {
                merchant: true,
            },
        });

        if (!food) {
            throw new NotFoundException('Food tidak ditemukan');
        }

        return food;
    }

    async create(createFoodDto: CreateFoodDto) {
        const merchant = await this.merchantRepository.findOneBy({
            id: createFoodDto.merchantId,
        });

        if (!merchant) {
            throw new NotFoundException('Merchant tidak ditemukan');
        }

        const food = this.foodRepository.create({
            name: createFoodDto.name,
            originalPrice: createFoodDto.originalPrice,
            discountPrice: createFoodDto.discountPrice,
            stock: createFoodDto.stock,
            pickupTime: createFoodDto.pickupTime,
            merchant: merchant,
        });

        return this.foodRepository.save(food);
    }

    async update(id: number, updateFoodDto: UpdateFoodDto) {
        const food = await this.findOne(id);

        if (updateFoodDto.merchantId) {
            const merchant = await this.merchantRepository.findOneBy({
                id: updateFoodDto.merchantId,
            });

            if (!merchant) {
                throw new NotFoundException('Merchant tidak ditemukan');
            }


            food.merchant = merchant;
        }

        Object.assign(food, updateFoodDto);

        return this.foodRepository.save(food);
    }

    async remove(id: number) {
        const food = await this.findOne(id);
        await this.foodRepository.remove(food);
        
        return { message: 'Food berhasil dihapus' };
    }
}
