
import { Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Body, } from '@nestjs/common';
import { FoodsService } from './foods.service.js';
import { CreateFoodDto } from './dto/create.dto.js';
import { UpdateFoodDto } from './dto/update.dto.js';

@Controller('foods')
export class FoodsController {
    constructor(private readonly foodsService: FoodsService) {}
    
    @Get()
    findAll() {
        return this.foodsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.foodsService.findOne(id);
    }

    @Post()
    create(@Body() createFoodDto: CreateFoodDto) {
        return this.foodsService.create(createFoodDto);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateFoodDto: UpdateFoodDto,
    ) {
        return this.foodsService.update(id, updateFoodDto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.foodsService.remove(id);
    }
}
