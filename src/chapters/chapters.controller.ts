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

import { ChaptersService } from './chapters.service';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { QueryChaptersDto } from './dto/query-chapters.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller()
export class ChaptersController {
  constructor(private readonly chaptersService: ChaptersService) {}

  // Ai cũng xem được danh sách chương của một truyện
  @Get('stories/:storyId/chapters')
  findAllByStory(
    @Param('storyId') storyId: string,
    @Query() query: QueryChaptersDto,
  ) {
    return this.chaptersService.findAllByStory(storyId, query);
  }

  // URL thân thiện: /chapter/<slug truyện>/chapter-<số chương>
  @Get('stories/:slug/chapters/:number')
  findOneByStorySlugAndNumber(
    @Param('slug') slug: string,
    @Param('number') number: string,
  ) {
    return this.chaptersService.findByStorySlugAndNumber(slug, number);
  }

  // Admin xem các chương vừa đăng/cập nhật cho dashboard
  @Get('chapters/recent')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findRecent(@Query() query: PaginationDto) {
    return this.chaptersService.findRecent(query);
  }

  // Ai cũng xem được chi tiết chương
  @Get('chapters/:id')
  findOne(@Param('id') id: string) {
    return this.chaptersService.findOne(id);
  }

  // Admin thêm chương
  @Post('stories/:storyId/chapters')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  create(
    @Param('storyId') storyId: string,
    @Body() createChapterDto: CreateChapterDto,
  ) {
    return this.chaptersService.create(storyId, createChapterDto);
  }

  // Admin cập nhật chương
  @Patch('chapters/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(
    @Param('id') id: string,
    @Body() updateChapterDto: UpdateChapterDto,
  ) {
    return this.chaptersService.update(id, updateChapterDto);
  }

  // Admin xóa chương
  @Delete('chapters/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  delete(@Param('id') id: string) {
    return this.chaptersService.delete(id);
  }
}
