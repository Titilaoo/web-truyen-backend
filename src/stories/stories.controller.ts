import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { StoriesService } from './stories.service';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';
import { QueryStoriesDto } from './dto/query-stories.dto';
import { QueryStoryDetailDto } from './dto/query-story-detail.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@Controller('stories')
export class StoriesController {
  constructor(private readonly storiesService: StoriesService) {}

  // Ai cũng xem được danh sách truyện (phân trang + lọc)
  @Get()
  findAll(@Query() query: QueryStoriesDto) {
    return this.storiesService.findAll(query);
  }

  // Ai cũng xem được chi tiết truyện theo slug.
  // Mục lục trả theo trang: ?chaptersPage=1&chaptersLimit=50&chaptersOrder=asc
  // Khu quản trị truyền ?includeHidden=true để thấy cả chương đang ẩn
  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query() query: QueryStoryDetailDto) {
    return this.storiesService.findOneBySlug(slug, query);
  }

  // Công khai: tăng lượt xem khi người đọc mở truyện
  @Post(':slug/view')
  @HttpCode(HttpStatus.OK)
  increaseViews(@Param('slug') slug: string) {
    return this.storiesService.incrementViewsBySlug(slug);
  }

  // Admin tạo truyện
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  create(@Body() createStoryDto: CreateStoryDto) {
    return this.storiesService.create(createStoryDto);
  }

  // Admin cập nhật truyện
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateStoryDto: UpdateStoryDto) {
    return this.storiesService.update(id, updateStoryDto);
  }

  // Admin xóa truyện
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  delete(@Param('id') id: string) {
    return this.storiesService.delete(id);
  }
}
