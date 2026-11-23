import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { RawResponse } from './common/decorators/raw-response.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // GET /api/health → { status, service, timestamp }
  @Get('health')
  @RawResponse()
  getHealth() {
    return this.appService.getHealth();
  }
}
