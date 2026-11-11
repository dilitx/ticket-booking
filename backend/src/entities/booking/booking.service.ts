import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Booking } from './booking.entity';
import { Event } from '../event/event.entity';
import { Seat } from '../seat/seat.entity';
import { E_BookingStatus } from './types';
import { E_SeatStatus } from '../seat/types';

@Injectable()
export class BookingService {
	constructor(
		@InjectRepository(Booking)
		private bookingRepository: Repository<Booking>,
		@InjectRepository(Event)
		private eventRepository: Repository<Event>,
		@InjectRepository(Seat)
		private seatRepository: Repository<Seat>,
		private dataSource: DataSource,
	) {}

	async createBooking(userId: number, eventId: number, seatId: number): Promise<Booking> {
		return await this.dataSource.transaction(async (manager) => {
			// 1. Получаем мероприятие с блокировкой
			const event = await manager.findOne(Event, {
				where: { id: eventId },
				lock: { mode: 'pessimistic_write' },
			});

			if (!event) {
				throw new NotFoundException(`Мероприятие с id ${eventId} не найдено`);
			}

			if (event.status !== 'active') {
				throw new BadRequestException(`Мероприятие не активно`);
			}

			// 2. Получаем место с блокировкой
			const seat = await manager.findOne(Seat, {
				where: { id: seatId, eventId },
				lock: { mode: 'pessimistic_write' },
			});

			if (!seat) {
				throw new NotFoundException('Место не найдено');
			}

			if (seat.isBlocked) {
				throw new BadRequestException('Это место заблокировано (проход или колонна)');
			}

			if (seat.status !== E_SeatStatus.Available) {
				throw new ConflictException('Место уже занято');
			}

			// 3. Проверяем, не забронировал ли пользователь УЖЕ ЭТО МЕСТО (а не всё мероприятие!)
			const existingBooking = await manager.findOne(Booking, {
				where: {
					userId,
					eventId,
					seatId,
					status: E_BookingStatus.Active,
				},
			});

			if (existingBooking) {
				throw new ConflictException('Вы уже забронировали это место');
			}

			// 4. Создаём бронирование
			const booking = manager.create(Booking, {
				userId,
				eventId,
				seatId,
				seatsCount: 1,
				totalPrice: seat.price,
				status: E_BookingStatus.Active,
			});

			const savedBooking = await manager.save(booking);

			// 5. Помечаем место как проданное
			seat.status = E_SeatStatus.Sold;
			await manager.save(seat);

			// 6. Возвращаем бронирование с данными
			const result = await manager.findOne(Booking, {
				where: { id: savedBooking.id },
				relations: { event: true, seat: true },
			});

			if (!result) {
				throw new NotFoundException('Бронирование не найдено после создания');
			}

			return result;
		});
	}

	async createBookingWithCount(userId: number, eventId: number, seatsCount: number = 1): Promise<Booking> {
		return await this.dataSource.transaction(async (manager) => {
			const event = await manager.findOne(Event, {
				where: { id: eventId },
				lock: { mode: 'pessimistic_write' },
			});

			if (!event) {
				throw new NotFoundException(`Мероприятие с id ${eventId} не найдено`);
			}

			if (event.status !== 'active') {
				throw new BadRequestException(`Мероприятие не активно`);
			}

			const existingBooking = await manager.findOne(Booking, {
				where: { userId, eventId, status: E_BookingStatus.Active },
			});

			if (existingBooking) {
				throw new ConflictException('Вы уже забронировали это мероприятие');
			}

			const activeBookingsCount = await manager.count(Booking, {
				where: { eventId, status: E_BookingStatus.Active },
			});

			if (activeBookingsCount >= event.totalSeats) {
				throw new ConflictException('Все места заняты');
			}

			const booking = manager.create(Booking, {
				userId,
				eventId,
				seatsCount,
				totalPrice: event.basePrice * seatsCount,
				status: E_BookingStatus.Active,
			});

			const savedBooking = await manager.save(booking);

			const result = await manager.findOne(Booking, {
				where: { id: savedBooking.id },
				relations: { event: true },
			});

			if (!result) {
				throw new NotFoundException('Бронирование не найдено после создания');
			}

			return result;
		});
	}

	async getUserBookings(userId: number): Promise<Booking[]> {
		return await this.bookingRepository.find({
			where: { userId, status: E_BookingStatus.Active },
			relations: { event: true },
			order: { createdAt: 'DESC' },
		});
	}

	async cancelBooking(userId: number, eventId: number): Promise<{ cancelled: true }> {
		return await this.dataSource.transaction(async (manager) => {
			// Находим бронь пользователя на это мероприятие (любую активную)
			const booking = await manager.findOne(Booking, {
				where: { userId, eventId, status: E_BookingStatus.Active },
				relations: { seat: true },
			});

			if (!booking) {
				throw new NotFoundException('Бронирование не найдено или уже отменено');
			}

			// Освобождаем конкретное место, связанное с этой бронью
			if (booking.seatId && booking.seat) {
				booking.seat.status = E_SeatStatus.Available;
				await manager.save(booking.seat);
			}

			booking.status = E_BookingStatus.Cancelled;
			await manager.save(booking);

			return { cancelled: true };
		});
	}

	async getEventBookings(eventId: number): Promise<Booking[]> {
		return await this.bookingRepository.find({
			where: { eventId, status: E_BookingStatus.Active },
			relations: { user: true },
		});
	}
}