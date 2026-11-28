import { Module } from '@nestjs/common';
import { FoodsController } from './foods.controller.js';
import { FoodsService } from './foods.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Food } from '../entities/food.entity.js';
import { Merchant } from '../entities/merchant.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Food, Merchant])],
  controllers: [FoodsController],
  providers: [FoodsService],
  exports: [FoodsService],
})
export class FoodsModule {}
