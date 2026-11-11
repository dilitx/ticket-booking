import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
	use(req: Request, res: Response, next: NextFunction) {
		// Берём requestId из заголовка (если пришёл от клиента) или генерируем новый
		const requestId = req.headers['x-request-id'] as string || randomUUID();

		// Сохраняем в объекте запроса для использования в контроллерах
		(req as any).requestId = requestId;

		// Добавляем в заголовок ответа
		res.setHeader('X-Request-Id', requestId);

		// Логируем запрос
		const startTime = Date.now();

		// После завершения запроса логируем время выполнения
		res.on('finish', () => {
			const durationMs = Date.now() - startTime;
			console.log(
				JSON.stringify({
					requestId,
					method: req.method,
					url: req.originalUrl,
					status: res.statusCode,
					durationMs,
					timestamp: new Date().toISOString(),
				}),
			);
		});

		next();
	}
}