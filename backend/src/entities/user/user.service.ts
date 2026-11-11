import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { genSalt, hash } from 'bcrypt';

@Injectable()
export class UserService {
	constructor(
		@InjectRepository(User)
		private userRepository: Repository<User>,
	) {}

	async createUser(userData: Partial<User>): Promise<User> {
		if (!userData.password) {
			throw new Error('Пароль обязателен');
		}

		const salt = await genSalt(10);
		const hashedPassword = await hash(userData.password, salt);

		const user = this.userRepository.create({
			...userData,
			password: hashedPassword,
		});

		return await this.userRepository.save(user);
	}

	async getAllUsers(): Promise<User[]> {
		return await this.userRepository.find();
	}

	async getUserById(id: number): Promise<User | null> {
		const user = await this.userRepository.findOne({ where: { id } });
		if (!user) {
			throw new NotFoundException(`Пользователь с id ${id} не найден`);
		}
		return user;
	}

	async deleteUser(id: number): Promise<void> {
		const result = await this.userRepository.delete(id);
		if (result.affected === 0) {
			throw new NotFoundException(`Пользователь с id ${id} не найден`);
		}
	}

	async updateUser(id: number, userData: Partial<User>): Promise<User> {
		if (userData.password) {
			const salt = await genSalt(10);
			userData.password = await hash(userData.password, salt);
		}

		await this.userRepository.update(id, userData);
		const user = await this.userRepository.findOne({ where: { id } });
		
		if (!user) {
			throw new NotFoundException(`Пользователь с id ${id} не найден`);
		}
		
		return user;
	}

    	async findByEmail(email: string): Promise<User | null> {
		return await this.userRepository.findOne({ where: { email } });
	}
}