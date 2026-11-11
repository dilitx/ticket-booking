import { Controller, Get, Post, Delete, Param, Req, Res, UseGuards, Body } from '@nestjs/common';
import type { Response } from 'express';
import { BookingService } from './booking.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller('bookings')
export class BookingController {
	constructor(private readonly bookingService: BookingService) {}

	@UseGuards(JwtAuthGuard)
	@Post('/events/:eventId')
	async createBooking(
		@Req() req: any,
		@Param('eventId') eventId: string,
		@Body() createBookingDto: CreateBookingDto,
		@Res() res: Response,
	) {
		try {
			const userId = req.user.id;

			// Если передан seatId — бронируем конкретное место
			if (createBookingDto.seatId) {
				const booking = await this.bookingService.createBooking(
					userId,
					Number(eventId),
					createBookingDto.seatId,
				);
				return res.status(201).send(booking);
			}

			// Иначе — старая логика с seatsCount
			const seatsCount = createBookingDto.seatsCount || 1;
			const booking = await this.bookingService.createBookingWithCount(
				userId,
				Number(eventId),
				seatsCount,
			);
			return res.status(201).send(booking);
		} catch (error: any) {
			if (error.status === 409) {
				return res.status(409).send({ message: error.message });
			}
			if (error.status === 404) {
				return res.status(404).send({ message: error.message });
			}
			return res.status(400).send({ message: error.message });
		}
	}

	@UseGuards(JwtAuthGuard)
	@Get('/me')
	async getMyBookings(@Req() req: any, @Res() res: Response) {
		const userId = req.user.id;
		const bookings = await this.bookingService.getUserBookings(userId);
		return res.status(200).send(bookings);
	}

	@UseGuards(JwtAuthGuard)
	@Delete('/events/:eventId')
	async cancelBooking(
		@Req() req: any,
		@Param('eventId') eventId: string,
		@Res() res: Response,
	) {
		try {
			const userId = req.user.id;
			const result = await this.bookingService.cancelBooking(userId, Number(eventId));
			return res.status(200).send(result);
		} catch (error: any) {
			return res.status(404).send({ message: error.message });
		}
	}

	@UseGuards(JwtAuthGuard)
	@Get('/events/:eventId')
	async getEventBookings(
		@Param('eventId') eventId: string,
		@Res() res: Response,
	) {
		try {
			const bookings = await this.bookingService.getEventBookings(Number(eventId));
			return res.status(200).send(bookings);
		} catch (error: any) {
			return res.status(404).send({ message: error.message });
		}
	}
}