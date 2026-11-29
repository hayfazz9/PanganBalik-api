import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { MerchantsService } from './merchants.service.js';
import { CreateMerchantDto } from './dto/create.dto.js';
import { UpdateMerchantDto } from './dto/update.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('merchants')
export class MerchantsController {
    constructor(private readonly merchantsService: MerchantsService) {}

    @Get()
    findAll() {
        return this.merchantsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.merchantsService.findOne(id);
    }
    
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() CreateMerchantDto: CreateMerchantDto) {
        return this.merchantsService.create(CreateMerchantDto);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() UpdateMerchantDto: UpdateMerchantDto,
    ) {
        return this.merchantsService.update(id, UpdateMerchantDto);
    }

    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.merchantsService.remove(id);
    }
}
