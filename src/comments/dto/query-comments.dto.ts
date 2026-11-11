import { IsOptional, IsString, MaxLength } from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

export class QueryCommentsDto extends PaginationDto {
  // Lọc bình luận của một chương; bỏ trống để lấy bình luận chung của truyện
  @IsOptional()
  @IsString()
  @MaxLength(50)
  chapterId?: string;
}
