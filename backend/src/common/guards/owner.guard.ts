import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { EventService } from '../../entities/event/event.service';

@Injectable()
export class OwnerGuard implements CanActivate {
	constructor(private eventService: EventService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest();
		const userId = request.user.id;
		const eventId = Number(request.params.id);

		const event = await this.eventService.getEventById(eventId);

		if (event.organizerId !== userId) {
			throw new ForbiddenException('Вы не являетесь владельцем этого мероприятия');
		}

		return true;
	}
}