import { IsNumber, Min, IsOptional } from 'class-validator';

export class CreateBookingDto {
	@IsOptional()
	@IsNumber({}, { message: 'Количество мест должно быть числом' })
	@Min(1, { message: 'Количество мест должно быть больше 0' })
	seatsCount?: number;

	@IsOptional()
	@IsNumber({}, { message: 'ID места должно быть числом' })
	@Min(1, { message: 'ID места должно быть больше 0' })
	seatId?: number;
}