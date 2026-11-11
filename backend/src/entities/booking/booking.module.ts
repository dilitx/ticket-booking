import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { Event } from '../event/event.entity';
import { Seat } from '../seat/seat.entity';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';

@Module({
	imports: [
		TypeOrmModule.forFeature([Booking, Event, Seat]),
	],
	controllers: [BookingController],
	providers: [BookingService],
	exports: [BookingService],
})
export class BookingModule {}