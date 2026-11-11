import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException, ConflictException } from '@nestjs/common';

// Мокаем весь модуль bcrypt
jest.mock('bcrypt', () => ({
	compare: jest.fn(),
	hash: jest.fn(),
}));

import * as bcrypt from 'bcrypt';

describe('AuthService', () => {
	let service: AuthService;
	let userService: Partial<Record<keyof UserService, jest.Mock>>;
	let jwtService: Partial<Record<keyof JwtService, jest.Mock>>;

	const mockUser = {
		id: 1,
		email: 'test@test.com',
		password: '$2b$10$hashedpassword',
		nameFirst: 'Тест',
		nameLast: 'Пользователь',
		role: 'user',
	};

	beforeEach(async () => {
		userService = {
			findByEmail: jest.fn(),
			createUser: jest.fn(),
		};

		jwtService = {
			sign: jest.fn().mockReturnValue('mock-jwt-token'),
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				AuthService,
				{ provide: UserService, useValue: userService },
				{ provide: JwtService, useValue: jwtService },
			],
		}).compile();

		service = module.get<AuthService>(AuthService);
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('validateUser', () => {
		it('должен выбросить UnauthorizedException если пользователь не найден', async () => {
			(userService.findByEmail as jest.Mock).mockResolvedValue(null);

			await expect(service.validateUser('notfound@test.com', '123456'))
				.rejects.toThrow(UnauthorizedException);
		});

		it('должен выбросить UnauthorizedException если пароль неверный', async () => {
			(userService.findByEmail as jest.Mock).mockResolvedValue(mockUser);
			(bcrypt.compare as jest.Mock).mockResolvedValue(false);

			await expect(service.validateUser('test@test.com', 'wrong'))
				.rejects.toThrow(UnauthorizedException);
		});

		it('должен вернуть пользователя если email и пароль верные', async () => {
			(userService.findByEmail as jest.Mock).mockResolvedValue(mockUser);
			(bcrypt.compare as jest.Mock).mockResolvedValue(true);

			const result = await service.validateUser('test@test.com', '123456');
			expect(result).toEqual(mockUser);
		});
	});

	describe('login', () => {
		it('должен вернуть access_token и данные пользователя', async () => {
			const result = await service.login(mockUser);

			expect(result).toHaveProperty('access_token', 'mock-jwt-token');
			expect(result.user).toEqual({
				id: 1,
				email: 'test@test.com',
				role: 'user',
				nameFirst: 'Тест',
				nameLast: 'Пользователь',
			});
			expect(jwtService.sign).toHaveBeenCalledWith({
				email: 'test@test.com',
				sub: 1,
				role: 'user',
			});
		});
	});

	describe('register', () => {
		it('должен выбросить ConflictException если email уже занят', async () => {
			(userService.findByEmail as jest.Mock).mockResolvedValue(mockUser);

			await expect(
				service.register({
					email: 'test@test.com',
					password: '123456',
					nameFirst: 'Новый',
					nameLast: 'Пользователь',
				}),
			).rejects.toThrow(ConflictException);
		});

		it('должен создать пользователя и вернуть его', async () => {
			(userService.findByEmail as jest.Mock).mockResolvedValue(null);
			(userService.createUser as jest.Mock).mockResolvedValue({
				...mockUser,
				email: 'new@test.com',
			});

			const result = await service.register({
				email: 'new@test.com',
				password: '123456',
				nameFirst: 'Новый',
				nameLast: 'Пользователь',
			});

			expect(result.email).toBe('new@test.com');
			expect(userService.createUser).toHaveBeenCalledWith(
				expect.objectContaining({
					email: 'new@test.com',
					role: 'user',
				}),
			);
		});
	});
});