import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { HistoryService } from './history.service';
import { SaveHistoryDto } from './dto/save-history.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

// Mọi route đều cần đăng nhập, chỉ thao tác trên lịch sử của chính mình
@Controller('history')
@UseGuards(JwtAuthGuard)
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  // Danh sách truyện đã đọc
  @Get()
  findAll(
    @CurrentUser() user: { idUser: number },
    @Query() paginationDto: PaginationDto,
  ) {
    return this.historyService.findAll(user.idUser, paginationDto);
  }

  // Chương đang đọc dở của một truyện (id hoặc slug)
  @Get(':storyId')
  findOne(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
  ) {
    return this.historyService.findOne(user.idUser, storyId);
  }

  // Lưu / cập nhật chương đang đọc (mỗi truyện một dòng nên trả 200)
  @Post()
  @HttpCode(HttpStatus.OK)
  save(
    @CurrentUser() user: { idUser: number },
    @Body() saveHistoryDto: SaveHistoryDto,
  ) {
    return this.historyService.save(user.idUser, saveHistoryDto);
  }
}
