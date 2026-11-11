import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './event.entity';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { SeatModule } from '../seat/seat.module';

@Module({
	imports: [
		TypeOrmModule.forFeature([Event]),
		SeatModule,
	],
	controllers: [EventController],
	providers: [EventService],
	exports: [EventService],
})
export class EventModule {}