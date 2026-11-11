import { IsString, IsNumber, IsDateString, MinLength, MaxLength, Min, IsOptional, IsUrl } from 'class-validator';

export class CreateEventDto {
	@IsString()
	@MinLength(5, { message: 'Название должно содержать минимум 5 символов' })
	@MaxLength(255)
	title: string;

	@IsOptional()
	@IsString()
	@MaxLength(2000)
	description?: string;

	@IsDateString({}, { message: 'Некорректная дата. Формат: YYYY-MM-DDTHH:mm:ss.sssZ' })
	date: string;

	@IsString()
	@MinLength(2)
	@MaxLength(255)
	venue: string;

	@IsOptional()
	@IsUrl({}, { message: 'Некорректный URL изображения' })
	imageUrl?: string;

	@IsNumber({}, { message: 'Количество мест должно быть числом' })
	@Min(1, { message: 'Количество мест должно быть больше 0' })
	totalSeats: number;

	@IsNumber({}, { message: 'Цена должна быть числом' })
	@Min(0, { message: 'Цена не может быть отрицательной' })
	basePrice: number;

	@IsString()
	@MinLength(2)
	@MaxLength(100)
	category: string;

	@IsOptional()
	@IsString()
	@MaxLength(50)
	schemaName?: string;
}