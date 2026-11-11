import { Controller, Get, Param, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SeatService } from './seat.service';
import { HALL_SCHEMAS } from '../../common/schemas/hall-schemas';

@Controller('seats')
export class SeatController {
	constructor(private readonly seatService: SeatService) {}

	@Get('/events/:eventId')
	async getSeatsByEvent(@Param('eventId') eventId: string, @Res() res: Response) {
		try {
			const seats = await this.seatService.getSeatsByEvent(Number(eventId));
			return res.status(200).send(seats);
		} catch (error) {
			return res.status(404).send({ message: 'Места не найдены' });
		}
	}

	// Новый endpoint: список доступных схем залов
	@Get('/schemas')
	async getSchemas(@Res() res: Response) {
		return res.status(200).send(HALL_SCHEMAS);
	}
}