import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from './config.module';
import { TypeOrmModule } from './db/typeorm.module';
import { UserModule } from './entities/user/user.module';
import { AuthModule } from './entities/auth/auth.module';
import { EventModule } from './entities/event/event.module';
import { BookingModule } from './entities/booking/booking.module';
import { HealthModule } from './common/health/health.module';
import { RequestIdMiddleware } from './common/middleware/request-id.middleware';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SeatModule } from './entities/seat/seat.module';

@Module({
	imports: [
		ConfigModule,
		TypeOrmModule,
		UserModule,
		AuthModule,
		EventModule,
		BookingModule,
		SeatModule,
		HealthModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		// Применяем middleware ко всем маршрутам
		consumer.apply(RequestIdMiddleware).forRoutes('*');
	}
}