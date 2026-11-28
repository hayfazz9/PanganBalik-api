import { IsString, IsNotEmpty, IsInt, Min, } from 'class-validator';

export class CreateReservationDto {
    @IsString()
    @IsNotEmpty()
    customerName: string;

    @IsInt()
    @Min(1)
    quantity: number;

    @IsInt()
    @Min(1)
    foodId: number;
}