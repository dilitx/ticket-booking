import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config();

export default new DataSource({
	type: 'postgres',
	host: process.env.POSTGRES_HOST || 'localhost',
	port: parseInt(process.env.POSTGRES_PORT || '5432'),
	username: process.env.POSTGRES_USERNAME || 'nest_test',
	password: process.env.POSTGRES_PASSWORD || 'nest_test',
	database: process.env.POSTGRES_DATABASE || 'nest_test',
	entities: ['src/**/*.entity.ts'],
	migrations: ['src/migrations/*.ts'],
});