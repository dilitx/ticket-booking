import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
	constructor(private dataSource: DataSource) {}

	// Простая проверка — сервер жив
	checkLive() {
		return {
			status: 'ok',
			timestamp: new Date().toISOString(),
		};
	}

	// Проверка готовности — БД подключена
	async checkReady() {
		try {
			// Проверяем подключение к БД
			await this.dataSource.query('SELECT 1');
			return {
				status: 'ok',
				timestamp: new Date().toISOString(),
				database: 'connected',
			};
		} catch (error) {
			throw new ServiceUnavailableException({
				status: 'error',
				timestamp: new Date().toISOString(),
				database: 'disconnected',
			});
		}
	}
}