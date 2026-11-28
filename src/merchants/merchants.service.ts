import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Merchant } from '../entities/merchant.entity.js';
import { CreateMerchantDto } from './dto/create.dto.js';
import { Update } from 'vite';
import { UpdateMerchantDto } from './dto/update.dto.js';

@Injectable()
export class MerchantsService {
    constructor(
        @InjectRepository(Merchant)
        private merchantRepository: Repository<Merchant>,
    ) {}

    findAll() {
        return this.merchantRepository.find();
    }

    async findOne(id: number) {
        const merchant = await this.merchantRepository.findOneBy({ id })

        if (!merchant) {
            throw new NotFoundException('Merchant tidak ditemukan');
        }

        return merchant;
    }

    create(CreateMerchantDto: CreateMerchantDto) {
        const merchant = this.merchantRepository.create(CreateMerchantDto);

        return this.merchantRepository.save(merchant);
    }

    async update(id: number, UpdateMerchantDto: UpdateMerchantDto) {
        const merchant = await this.findOne(id);
        Object.assign(merchant, UpdateMerchantDto);

        return this.merchantRepository.save(merchant);
    }

    async remove(id: number) {
        const merchant = await this.findOne(id);
        await this.merchantRepository.remove(merchant);

        return { message: 'Merchant berhasil dihapus' };
    }
}
