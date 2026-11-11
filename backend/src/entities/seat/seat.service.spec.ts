import { Test, TestingModule } from '@nestjs/testing';
import { SeatService } from './seat.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Seat } from './seat.entity';
import { DataSource } from 'typeorm';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { E_SeatStatus } from './types';

describe('SeatService', () => {
	let service: SeatService;
	let seatRepository: Partial<Record<keyof any, jest.Mock>>;
	let dataSource: Partial<Record<keyof DataSource, jest.Mock>>;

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

	beforeEach(async () => {
		seatRepository = {
			find: jest.fn(),
			findOne: jest.fn(),
			save: jest.fn(),
		};

		dataSource = {
			transaction: jest.fn().mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn(),
					save: jest.fn(),
				};
				return callback(mockManager);
			}),
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				SeatService,
				{ provide: getRepositoryToken(Seat), useValue: seatRepository },
				{ provide: DataSource, useValue: dataSource },
			],
		}).compile();

		service = module.get<SeatService>(SeatService);
	});

	describe('getSeatsByEvent', () => {
		it('должен вернуть все места мероприятия', async () => {
			(seatRepository.find as jest.Mock).mockResolvedValue([mockSeat]);

			const result = await service.getSeatsByEvent(1);

			expect(result).toEqual([mockSeat]);
			expect(seatRepository.find).toHaveBeenCalledWith(
				expect.objectContaining({
					where: { eventId: 1 },
				}),
			);
		});
	});

	describe('getAvailableSeatsByEvent', () => {
		it('должен вернуть только доступные места', async () => {
			(seatRepository.find as jest.Mock).mockResolvedValue([mockSeat]);

			const result = await service.getAvailableSeatsByEvent(1);

			expect(result).toEqual([mockSeat]);
			expect(seatRepository.find).toHaveBeenCalledWith(
				expect.objectContaining({
					where: {
						eventId: 1,
						isBlocked: false,
						status: E_SeatStatus.Available,
					},
				}),
			);
		});
	});

	describe('reserveSeat', () => {
		it('должен выбросить NotFoundException если место не найдено', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue(null),
				};
				return callback(mockManager);
			});

			await expect(service.reserveSeat(999))
				.rejects.toThrow(NotFoundException);
		});

		it('должен выбросить ConflictException если место заблокировано', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue({ ...mockSeat, isBlocked: true }),
				};
				return callback(mockManager);
			});

			await expect(service.reserveSeat(1))
				.rejects.toThrow(ConflictException);
		});

		it('должен зарезервировать доступное место', async () => {
			(dataSource.transaction as jest.Mock).mockImplementation(async (callback) => {
				const mockManager = {
					findOne: jest.fn().mockResolvedValue(mockSeat),
					save: jest.fn().mockResolvedValue({ ...mockSeat, status: E_SeatStatus.Reserved }),
				};
				return callback(mockManager);
			});

			const result = await service.reserveSeat(1);

			expect(result.status).toBe(E_SeatStatus.Reserved);
		});
	});

	describe('releaseSeat', () => {
		it('должен освободить место', async () => {
			(seatRepository.findOne as jest.Mock).mockResolvedValue({
				...mockSeat,
				status: E_SeatStatus.Sold,
			});
			(seatRepository.save as jest.Mock).mockResolvedValue({
				...mockSeat,
				status: E_SeatStatus.Available,
			});

			const result = await service.releaseSeat(1);

			expect(result.status).toBe(E_SeatStatus.Available);
		});
	});
});