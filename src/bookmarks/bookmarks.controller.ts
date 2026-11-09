import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { BookmarksService } from './bookmarks.service';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

// Mọi route đều cần đăng nhập, dữ liệu chỉ của chính user đang gọi
@Controller('bookmarks')
@UseGuards(JwtAuthGuard)
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  // Danh sách truyện đã bookmark của mình
  @Get()
  findAll(
    @CurrentUser() user: { idUser: number },
    @Query() paginationDto: PaginationDto,
  ) {
    return this.bookmarksService.findAll(user.idUser, paginationDto);
  }

  // Kiểm tra đã bookmark truyện chưa (nhận id hoặc slug)
  @Get(':storyId')
  check(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
  ) {
    return this.bookmarksService.check(user.idUser, storyId);
  }

  // Thêm bookmark (gọi lại nhiều lần vẫn an toàn)
  @Post()
  @HttpCode(HttpStatus.OK)
  create(
    @CurrentUser() user: { idUser: number },
    @Body() createBookmarkDto: CreateBookmarkDto,
  ) {
    return this.bookmarksService.create(user.idUser, createBookmarkDto);
  }

  // Xoá bookmark theo id hoặc slug của truyện
  @Delete(':storyId')
  remove(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
  ) {
    return this.bookmarksService.remove(user.idUser, storyId);
  }
}
