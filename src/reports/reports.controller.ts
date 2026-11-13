import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { ReportsService } from './reports.service';
import { CreateReportDto } from './dto/create-report.dto';
import { QueryReportsDto } from './dto/query-reports.dto';
import { UpdateReportDto } from './dto/update-report.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  // Người dùng đã đăng nhập gửi báo cáo chương / bình luận
  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @CurrentUser() user: { idUser: number; role: string },
    @Body() createReportDto: CreateReportDto,
  ) {
    return this.reportsService.create(user, createReportDto);
  }

  // Admin xem toàn bộ báo cáo
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAll(@Query() query: QueryReportsDto) {
    return this.reportsService.findAllForAdmin(query);
  }

  // Admin xử lý hoặc bỏ qua báo cáo
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(
    @CurrentUser() user: { idUser: number; role: string },
    @Param('id') id: string,
    @Body() updateReportDto: UpdateReportDto,
  ) {
    return this.reportsService.update(user, id, updateReportDto);
  }
}
