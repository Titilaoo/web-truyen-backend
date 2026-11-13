import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  // Ai cũng xem được bình luận (id hoặc slug).
  // ?chapterId=... → bình luận của chương, bỏ trống → bình luận chung của truyện
  @Get('stories/:storyId/comments')
  findAllByStory(
    @Param('storyId') storyId: string,
    @Query() queryDto: QueryCommentsDto,
  ) {
    return this.commentsService.findAllByStory(storyId, queryDto);
  }

  // Bình luận của chính mình (dùng cho trang profile)
  @Get('comments/me')
  @UseGuards(JwtAuthGuard)
  findMine(
    @CurrentUser() user: { idUser: number },
    @Query() paginationDto: PaginationDto,
  ) {
    return this.commentsService.findAllByUser(user.idUser, paginationDto);
  }

  // Admin xem toàn bộ bình luận
  @Get('comments')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAll(@Query() queryDto: QueryAdminCommentsDto) {
    return this.commentsService.findAllForAdmin(queryDto);
  }

  // Đăng bình luận / trả lời (cần đăng nhập)
  @Post('stories/:storyId/comments')
  @UseGuards(JwtAuthGuard)
  create(
    @CurrentUser() user: { idUser: number; role: string },
    @Param('storyId') storyId: string,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.commentsService.create(user, storyId, createCommentDto);
  }

  // Sửa bình luận của chính mình
  @Patch('comments/:id')
  @UseGuards(JwtAuthGuard)
  update(
    @CurrentUser() user: { idUser: number; role: string },
    @Param('id') id: string,
    @Body() updateCommentDto: UpdateCommentDto,
  ) {
    return this.commentsService.update(user, id, updateCommentDto);
  }

  // Xoá bình luận của mình, admin xoá được của mọi người
  @Delete('comments/:id')
  @UseGuards(JwtAuthGuard)
  remove(
    @CurrentUser() user: { idUser: number; role: string },
    @Param('id') id: string,
  ) {
    return this.commentsService.remove(user, id);
  }
}
