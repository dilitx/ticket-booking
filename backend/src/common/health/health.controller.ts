import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
	constructor(private readonly healthService: HealthService) {}

	@Get('live')
	async checkLive() {
		return this.healthService.checkLive();
	}

	@Get('ready')
	async checkReady() {
		return this.healthService.checkReady();
	}
}