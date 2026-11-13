import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

export class QueryAdminCommentsDto extends PaginationDto {
  // Tìm theo nội dung, tên người dùng hoặc tên truyện
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() || undefined : value,
  )
  @IsString()
  @MaxLength(100)
  search?: string;

  // Lọc theo một truyện cụ thể
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MaxLength(50)
  storyId?: string;

  // all: tất cả, story: bình luận truyện, chapter: bình luận chương, reply: trả lời
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn(['all', 'story', 'chapter', 'reply'])
  scope?: 'all' | 'story' | 'chapter' | 'reply';
}
