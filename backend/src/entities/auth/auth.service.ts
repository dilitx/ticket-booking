import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { compare } from 'bcrypt';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { E_Role } from '../user/types';

@Injectable()
export class AuthService {
	constructor(
		private userService: UserService,
		private jwtService: JwtService,
	) {}

	async validateUser(email: string, password: string): Promise<any> {
		const user = await this.userService.findByEmail(email);

		if (!user) {
			throw new UnauthorizedException('Пользователь не найден');
		}

		const isPasswordValid = await compare(password, user.password);

		if (!isPasswordValid) {
			throw new UnauthorizedException('Неверный пароль');
		}

		return user;
	}

	async login(user: any) {
		const payload = { email: user.email, sub: user.id, role: user.role };
		return {
			access_token: this.jwtService.sign(payload),
			user: {
				id: user.id,
				email: user.email,
				role: user.role,
				nameFirst: user.nameFirst,
				nameLast: user.nameLast,
			},
		};
	}

	async register(createUserDto: CreateUserDto) {
		const existingUser = await this.userService.findByEmail(createUserDto.email);

		if (existingUser) {
			throw new ConflictException('Пользователь с таким email уже существует');
		}

		const userData: any = {
			...createUserDto,
			role: createUserDto.role || E_Role.User,
		};

		if (createUserDto.birthDate) {
			userData.birthDate = new Date(createUserDto.birthDate);
		}

		const user = await this.userService.createUser(userData);

		return user;
	}
}