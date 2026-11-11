import { Controller, Get, Post, Put, Delete, Body, Param, Req, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { EventService } from './event.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { OwnerGuard } from '../../common/guards/owner.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { E_Role } from '../user/types';

@Controller('events')
export class EventController {
	constructor(private readonly eventService: EventService) {}

	@Get('/')
	async getAllEvents(@Res() res: Response) {
		const events = await this.eventService.getAllEvents();
		return res.status(200).send(events);
	}

	@Get('/:id')
	async getEvent(@Param('id') id: string, @Res() res: Response) {
		try {
			const event = await this.eventService.getEventById(Number(id));
			return res.status(200).send(event);
		} catch (error) {
			return res.status(404).send({ message: 'Event not found' });
		}
	}

	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(E_Role.Organizer)
	@Post('/')
	async createEvent(@Req() req: any, @Body() createEventDto: CreateEventDto, @Res() res: Response) {
		try {
			const event = await this.eventService.createEvent({
				...createEventDto,
				date: new Date(createEventDto.date),
				organizerId: req.user.id,
			});
			return res.status(201).send(event);
		} catch (error) {
			return res.status(400).send({ message: 'Ошибка при создании мероприятия' });
		}
	}

	@UseGuards(JwtAuthGuard, RolesGuard, OwnerGuard)
	@Roles(E_Role.Organizer)
	@Put('/:id')
	async updateEvent(@Param('id') id: string, @Body() updateEventDto: UpdateEventDto, @Res() res: Response) {
		try {
			const eventData: any = { ...updateEventDto };
			if (updateEventDto.date) {
				eventData.date = new Date(updateEventDto.date);
			}
			const event = await this.eventService.updateEvent(Number(id), eventData);
			return res.status(200).send(event);
		} catch (error) {
			return res.status(404).send({ message: 'Event not found' });
		}
	}

	@UseGuards(JwtAuthGuard, RolesGuard, OwnerGuard)
	@Roles(E_Role.Organizer)
	@Delete('/:id')
	async deleteEvent(@Param('id') id: string, @Res() res: Response) {
		try {
			await this.eventService.deleteEvent(Number(id));
			return res.status(200).send({ message: 'Event deleted' });
		} catch (error) {
			return res.status(404).send({ message: 'Event not found' });
		}
	}
}