import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const logger = new Logger('Bootstrap');

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
		}),
	);

	// Разрешаем CORS для фронтенда
	app.enableCors({
		origin: [
			'http://localhost:5173',   // локальная разработка Vue
			'http://localhost:8080',   // Docker frontend
			'http://localhost',        // production
		],
		credentials: true,
	});

	const port = process.env.PORT ?? 3000;
	await app.listen(port);
	logger.log(`🚀 Сервер запущен на http://localhost:${port}`);
}

bootstrap();