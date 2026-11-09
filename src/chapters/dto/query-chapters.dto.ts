import { Transform } from 'class-transformer';
import { IsIn, IsOptional } from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

export class QueryChaptersDto extends PaginationDto {
  // asc: chương cũ trước (mặc định), desc: chương mới trước
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';
}
