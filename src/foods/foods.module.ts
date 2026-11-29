
import { Module } from '@nestjs/common';
import { FoodsController } from './foods.controller.js';
import { FoodsService } from './foods.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Food } from '../entities/food.entity.js';
import { Merchant } from '../entities/merchant.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Food, Merchant]),
    AuthModule,
  ],
  controllers: [FoodsController],
  providers: [FoodsService],
  exports: [FoodsService],
})
export class FoodsModule {}
