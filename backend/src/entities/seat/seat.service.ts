import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Seat } from './seat.entity';
import { E_SeatStatus } from './types';
import { HallSchema, getSchemaByName } from '../../common/schemas/hall-schemas';

@Injectable()
export class SeatService {
	constructor(
		@InjectRepository(Seat)
		private seatRepository: Repository<Seat>,
		private dataSource: DataSource,
	) {}

	// Создать места по схеме зала
	async createSeatsForEvent(eventId: number, basePrice: number, schemaName: string): Promise<Seat[]> {
		const schema = getSchemaByName(schemaName);

		if (!schema) {
			throw new NotFoundException(`Схема зала "${schemaName}" не найдена`);
		}

		const seats: Partial<Seat>[] = [];

		for (const row of schema.rows) {
			const section = schema.sections.find(s => s.rows.includes(row.rowNumber));
			const sectionName = section?.name || 'parter';
			const priceMultiplier = section?.priceMultiplier || 1;

			let seatCounter = 1; // Счётчик только для реальных мест
			let blockedCounter = -1; // Счётчик для заблокированных (отрицательные числа)

			for (const seatItem of row.seats) {
				if (seatItem === 'gap') {
					// Проход — отрицательный seatNumber, не влияет на нумерацию
					seats.push({
						eventId,
						rowNumber: row.rowNumber,
						seatNumber: blockedCounter--,
						category: sectionName,
						price: 0,
						status: E_SeatStatus.Available,
						isBlocked: true,
						blockType: 'gap',
					});
				} else if (seatItem === 'column') {
					// Колонна — отрицательный seatNumber
					seats.push({
						eventId,
						rowNumber: row.rowNumber,
						seatNumber: blockedCounter--,
						category: sectionName,
						price: 0,
						status: E_SeatStatus.Available,
						isBlocked: true,
						blockType: 'column',
					});
				} else {
					// Реальное место — положительный seatNumber, увеличивается
					seats.push({
						eventId,
						rowNumber: row.rowNumber,
						seatNumber: seatCounter++,
						category: sectionName,
						price: Math.round(basePrice * priceMultiplier),
						status: E_SeatStatus.Available,
						isBlocked: false,
						blockType: null,
					});
				}
			}
		}

		return await this.seatRepository.save(seats as Seat[]);
	}

	// Получить все места мероприятия (включая заблокированные)
	async getSeatsByEvent(eventId: number): Promise<Seat[]> {
		return await this.seatRepository.find({
			where: { eventId },
			order: { rowNumber: 'ASC', seatNumber: 'ASC' },
		});
	}

	// Получить только доступные места (без заблокированных)
	async getAvailableSeatsByEvent(eventId: number): Promise<Seat[]> {
		return await this.seatRepository.find({
			where: {
				eventId,
				isBlocked: false,
				status: E_SeatStatus.Available,
			},
			order: { rowNumber: 'ASC', seatNumber: 'ASC' },
		});
	}

	async reserveSeat(seatId: number): Promise<Seat> {
		return await this.dataSource.transaction(async (manager) => {
			const seat = await manager.findOne(Seat, {
				where: { id: seatId },
				lock: { mode: 'pessimistic_write' },
			});

			if (!seat) {
				throw new NotFoundException('Место не найдено');
			}

			if (seat.isBlocked) {
				throw new ConflictException('Это место заблокировано (проход или колонна)');
			}

			if (seat.status !== E_SeatStatus.Available) {
				throw new ConflictException('Место уже занято');
			}

			seat.status = E_SeatStatus.Reserved;
			return await manager.save(seat);
		});
	}

	async confirmSeatPurchase(seatId: number): Promise<Seat> {
		const seat = await this.seatRepository.findOne({ where: { id: seatId } });
		
		if (!seat) {
			throw new NotFoundException('Место не найдено');
		}

		seat.status = E_SeatStatus.Sold;
		return await this.seatRepository.save(seat);
	}

	async releaseSeat(seatId: number): Promise<Seat> {
		const seat = await this.seatRepository.findOne({ where: { id: seatId } });
		
		if (!seat) {
			throw new NotFoundException('Место не найдено');
		}

		seat.status = E_SeatStatus.Available;
		return await this.seatRepository.save(seat);
	}
}