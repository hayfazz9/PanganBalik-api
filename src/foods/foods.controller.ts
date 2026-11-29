
import { Controller, Get, Post, Patch, Delete, Param, ParseIntPipe, Body, UseGuards, } from '@nestjs/common';
import { FoodsService } from './foods.service.js';
import { CreateFoodDto } from './dto/create.dto.js';
import { UpdateFoodDto } from './dto/update.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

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

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() createFoodDto: CreateFoodDto) {
        return this.foodsService.create(createFoodDto);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateFoodDto: UpdateFoodDto,
    ) {
        return this.foodsService.update(id, updateFoodDto);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.foodsService.remove(id);
    }
}
