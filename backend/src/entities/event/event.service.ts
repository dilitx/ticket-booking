import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { E_EventStatus } from './types';
import { SeatService } from '../seat/seat.service';

@Injectable()
export class EventService {
	constructor(
		@InjectRepository(Event)
		private eventRepository: Repository<Event>,
		private seatService: SeatService,
	) {}

	async createEvent(eventData: Partial<Event>): Promise<Event> {
		const schemaName = eventData.schemaName || 'concert_hall';
		
		const event = this.eventRepository.create({
			...eventData,
			schemaName,
		});
		
		const savedEvent = await this.eventRepository.save(event);

		// Автоматически создаём места по схеме
		await this.seatService.createSeatsForEvent(
			savedEvent.id,
			savedEvent.basePrice,
			schemaName,
		);

		return savedEvent;
	}

	async getAllEvents(): Promise<Event[]> {
		return await this.eventRepository.find({
			where: { status: E_EventStatus.Active },
			order: { date: 'ASC' },
		});
	}

	async getEventById(id: number): Promise<Event> {
		const event = await this.eventRepository.findOne({ where: { id } });
		if (!event) {
			throw new NotFoundException(`Мероприятие с id ${id} не найдено`);
		}
		return event;
	}

	async updateEvent(id: number, eventData: Partial<Event>): Promise<Event> {
		const event = await this.getEventById(id);
		await this.eventRepository.update(id, eventData);
		return await this.getEventById(id);
	}

	async deleteEvent(id: number): Promise<void> {
		const event = await this.getEventById(id);
		await this.eventRepository.remove(event);
	}

	async getEventsByOrganizer(organizerId: number): Promise<Event[]> {
		return await this.eventRepository.find({
			where: { organizerId },
			order: { date: 'ASC' },
		});
	}
}