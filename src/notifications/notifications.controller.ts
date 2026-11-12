import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { NotificationsService } from './notifications.service';
import { QueryNotificationsDto } from './dto/query-notifications.dto';
import { CreateBroadcastDto } from './dto/create-broadcast.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

// Mọi route đều cần đăng nhập, chỉ thao tác trên thông báo của chính mình
@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // Danh sách thông báo (?isRead=false&type=system&page=1&limit=10)
  @Get()
  findAll(
    @CurrentUser() user: { idUser: number },
    @Query() queryDto: QueryNotificationsDto,
  ) {
    return this.notificationsService.findAll(user.idUser, queryDto);
  }

  // Số thông báo chưa đọc
  @Get('unread-count')
  unreadCount(@CurrentUser() user: { idUser: number }) {
    return this.notificationsService.unreadCount(user.idUser);
  }

  // Admin gửi thông báo cho toàn bộ người dùng
  @Post('broadcast')
  @UseGuards(RolesGuard)
  @Roles('admin')
  @HttpCode(HttpStatus.OK)
  broadcast(@Body() createBroadcastDto: CreateBroadcastDto) {
    return this.notificationsService.broadcast(
      createBroadcastDto.title,
      createBroadcastDto.message,
    );
  }

  // Đánh dấu tất cả đã đọc
  @Patch('read-all')
  @HttpCode(HttpStatus.OK)
  markAllAsRead(@CurrentUser() user: { idUser: number }) {
    return this.notificationsService.markAllAsRead(user.idUser);
  }

  // Đánh dấu một thông báo đã đọc
  @Patch(':id/read')
  @HttpCode(HttpStatus.OK)
  markAsRead(
    @CurrentUser() user: { idUser: number },
    @Param('id') id: string,
  ) {
    return this.notificationsService.markAsRead(user.idUser, id);
  }
}
