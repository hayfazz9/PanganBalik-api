import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateFoodDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @Min(0)
    originalPrice: number;

    @IsNumber()
    @Min(0)
    discountPrice: number;

    @IsInt()
    @Min(0)
    stock: number;

    @IsString()
    @IsNotEmpty()
    pickupTime: string;

    @IsInt()
    @Min(1)
    merchantId: number;
}