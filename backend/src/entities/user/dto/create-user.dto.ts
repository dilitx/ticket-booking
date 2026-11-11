import { IsEmail, IsString, MinLength, MaxLength, IsOptional, IsEnum } from 'class-validator';
import { E_Gender, E_Role } from '../types';

export class CreateUserDto {
	@IsEmail({}, { message: 'Некорректный email' })
	email: string;

	@IsString()
	@MinLength(6, { message: 'Пароль должен содержать минимум 6 символов' })
	@MaxLength(50, { message: 'Пароль не должен быть длиннее 50 символов' })
	password: string;

	@IsString()
	@MinLength(2, { message: 'Имя должно содержать минимум 2 символа' })
	@MaxLength(50)
	nameFirst: string;

	@IsString()
	@MinLength(2, { message: 'Фамилия должна содержать минимум 2 символа' })
	@MaxLength(50)
	nameLast: string;

	@IsOptional()
	@IsString()
	birthDate?: string;

	@IsOptional()
	@IsEnum(E_Gender, { message: 'Пол должен быть "m" или "f"' })
	gender?: E_Gender;

	@IsOptional()
	@IsEnum(E_Role, { message: 'Роль должна быть "user" или "organizer"' })
	role?: E_Role;
}