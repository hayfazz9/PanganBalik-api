import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { Merchant } from './entities/merchant.entity.js';
import { Food } from './entities/food.entity.js';
import { Reservation } from './entities/reservation.entity.js';
import { MerchantsModule } from './merchants/merchants.module.js';
import { FoodsModule } from './foods/foods.module.js';
import { ReservationsModule } from './reservations/reservations.module.js';
import { AuthModule } from './auth/auth.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (ConfigService: ConfigService) => ({
        type: 'postgres',
        url: ConfigService.get<string>('DATABASE_URL'),
        autoLoadEntities: true,
        synchronize: true,
        ssl: {
          rejectUnauthorized: false,
        },
        extra: {
          max: 1,
        },
      }),
    }),

    TypeOrmModule.forFeature([Merchant, Food, Reservation]),

    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'panganbalik-api',
    }),

    MerchantsModule,

    FoodsModule,

    ReservationsModule,

    AuthModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
