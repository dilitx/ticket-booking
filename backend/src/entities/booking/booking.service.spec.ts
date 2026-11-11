import { Test, TestingModule } from '@nestjs/testing';
import { BookingService } from './booking.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { Event } from '../event/event.entity';
import { Seat } from '../seat/seat.entity';
import { DataSource } from 'typeorm';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { E_BookingStatus } from './types';
import { E_SeatStatus } from '../seat/types';

describe('BookingService', () => {
	let service: BookingService;
	let bookingRepository: Partial<Record<keyof any, jest.Mock>>;
	let eventRepository: Partial<Record<keyof any, jest.Mock>>;
	let seatRepository: Partial<Record<keyof any, jest.Mock>>;
	let dataSource: Partial<Record<keyof DataSource, jest.Mock>>;

	const mockEvent = {
		id: 1,
		title: 'Тестовое мероприятие',
		status: 'active',
		totalSeats: 100,
		basePrice: 2500,
	};

	const mockSeat = {
		id: 1,
		eventId: 1,
		rowNumber: 1,
		seatNumber: 1,
		category: 'parter',
		price: 2500,
		status: E_SeatStatus.Available,
		isBlocked: false,
		blockType: null,
	};

	const mockBooking = {
		id: 1,
		userId: 1,
		eventId: 1,
		seatId: 1,
		seatsCount: 1,
		totalPrice: 2500,
		status: E_BookingStatus.Active,
	};

	beforeEach(async () => {
		bookingRepository = {
			find: jest.fn(),
			findOne: jest.fn(),
			create: jest.fn(),
			save: jest.fn(),
			count: jest.fn(),
		};

		eventRepository = {
			findOne: jest.fn(),
		};

		seatRepository = {
			findOne: jest.fn(),
			save: jest.fn(),
		};

		dataSource = {
			transaction: jest.fn().mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn(),
					create: jest.fn(),
					save: jest.fn(),
					count: jest.fn(),
				};
				return callback(mockManager);
			}),
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				BookingService,
				{ provide: getRepositoryToken(Booking), useValue: bookingRepository },
				{ provide: getRepositoryToken(Event), useValue: eventRepository },
				{ provide: getRepositoryToken(Seat), useValue: seatRepository },
				{ provide: DataSource, useValue: dataSource },
			],
		}).compile();

		service = module.get<BookingService>(BookingService);
	});

	describe('createBooking', () => {
		it('должен выбросить NotFoundException если мероприятие не найдено', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue(null),
				};
				return callback(mockManager);
			});

			await expect(service.createBooking(1, 999, 1))
				.rejects.toThrow(NotFoundException);
		});

		it('должен выбросить BadRequestException если мероприятие не активно', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue({ ...mockEvent, status: 'cancelled' }),
				};
				return callback(mockManager);
			});

			await expect(service.createBooking(1, 1, 1))
				.rejects.toThrow(BadRequestException);
		});

		it('должен выбросить NotFoundException если место не найдено', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn()
						.mockResolvedValueOnce(mockEvent)
						.mockResolvedValueOnce(null),
				};
				return callback(mockManager);
			});

			await expect(service.createBooking(1, 1, 999))
				.rejects.toThrow(NotFoundException);
		});

		it('должен выбросить BadRequestException если место заблокировано', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn()
						.mockResolvedValueOnce(mockEvent)
						.mockResolvedValueOnce({ ...mockSeat, isBlocked: true }),
				};
				return callback(mockManager);
			});

			await expect(service.createBooking(1, 1, 1))
				.rejects.toThrow(BadRequestException);
		});

		it('должен выбросить ConflictException если место уже занято', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn()
						.mockResolvedValueOnce(mockEvent)
						.mockResolvedValueOnce({ ...mockSeat, status: E_SeatStatus.Sold }),
				};
				return callback(mockManager);
			});

			await expect(service.createBooking(1, 1, 1))
				.rejects.toThrow(ConflictException);
		});

		it('должен создать бронирование и пометить место как проданное', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn()
						.mockResolvedValueOnce(mockEvent)
						.mockResolvedValueOnce(mockSeat)
						.mockResolvedValueOnce(null)
						.mockResolvedValueOnce(mockBooking),
					create: jest.fn().mockReturnValue(mockBooking),
					save: jest.fn().mockResolvedValue(mockBooking),
				};
				return callback(mockManager);
			});

			const result = await service.createBooking(1, 1, 1);

			expect(result).toBeDefined();
			expect(result.userId).toBe(1);
			expect(result.eventId).toBe(1);
			expect(result.seatId).toBe(1);
		});
	});

	describe('cancelBooking', () => {
		it('должен выбросить NotFoundException если бронь не найдена', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue(null),
				};
				return callback(mockManager);
			});

			await expect(service.cancelBooking(1, 1))
				.rejects.toThrow(NotFoundException);
		});

		it('должен отменить бронирование и освободить место', async () => {
			const mockBookingWithSeat = {
				...mockBooking,
				seat: mockSeat,
			};

			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue(mockBookingWithSeat),
					save: jest.fn().mockResolvedValue(mockBookingWithSeat),
				};
				return callback(mockManager);
			});

			const result = await service.cancelBooking(1, 1);

			expect(result).toEqual({ cancelled: true });
		});
	});

	describe('getUserBookings', () => {
		it('должен вернуть список бронирований пользователя', async () => {
			(bookingRepository.find as jest.Mock).mockResolvedValue([mockBooking]);

			const result = await service.getUserBookings(1);

			expect(result).toEqual([mockBooking]);
			expect(bookingRepository.find).toHaveBeenCalledWith(
				expect.objectContaining({
					where: { userId: 1, status: E_BookingStatus.Active },
				}),
			);
		});
	});
});