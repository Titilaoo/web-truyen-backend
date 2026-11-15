import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';

import { SettingsService } from './settings.service';
import { UpdateSiteSettingsDto } from './dto/update-site-settings.dto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  // Cấu hình công khai cho người đọc (fanpage, ...)
  @Get()
  getSettings() {
    return this.settingsService.getPublicSettings();
  }

  // Chỉ admin được đổi cấu hình website
  @Patch()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(@Body() updateSiteSettingsDto: UpdateSiteSettingsDto) {
    return this.settingsService.update(updateSiteSettingsDto);
  }
}
