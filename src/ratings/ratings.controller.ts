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

import { RatingsService } from './ratings.service';
import { RateStoryDto } from './dto/rate-story.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('stories/:storyId/ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  // Ai cũng xem được danh sách đánh giá của truyện
  @Get()
  findAllByStory(
    @Param('storyId') storyId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.ratingsService.findAllByStory(storyId, paginationDto);
  }

  // Điểm của chính mình (dùng để tô sáng số sao đã chọn)
  @Get('me')
  @UseGuards(JwtAuthGuard)
  findMine(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
  ) {
    return this.ratingsService.findMine(user.idUser, storyId);
  }

  // Chấm điểm / đổi điểm (mỗi user 1 điểm cho mỗi truyện)
  @Post()
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  rate(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
    @Body() rateStoryDto: RateStoryDto,
  ) {
    return this.ratingsService.rate(user.idUser, storyId, rateStoryDto.score);
  }

  // Bỏ đánh giá của mình
  @Delete()
  @UseGuards(JwtAuthGuard)
  remove(
    @CurrentUser() user: { idUser: number },
    @Param('storyId') storyId: string,
  ) {
    return this.ratingsService.remove(user.idUser, storyId);
  }
}
