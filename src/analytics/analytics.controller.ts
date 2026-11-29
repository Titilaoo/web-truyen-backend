import { Controller, Get, Query, UseGuards } from '@nestjs/common';

import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  // Admin xem số liệu GA4 của website (7 / 28 / 90 ngày gần nhất)
  @Get('ga4/overview')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  overview(@Query('days') days?: string) {
    return this.analyticsService.getOverview(Number(days));
  }
}
