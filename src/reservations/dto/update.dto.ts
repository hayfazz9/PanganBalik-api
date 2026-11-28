import { IsEnum, IsOptional } from "class-validator";
import { ReservationStatus } from "../../entities/reservation.entity.js";

export class UpdateReservationDto {
    @IsOptional()
    @IsEnum(ReservationStatus)
    status?: ReservationStatus;
}