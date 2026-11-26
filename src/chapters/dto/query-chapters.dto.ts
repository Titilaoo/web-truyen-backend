import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional } from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

export class QueryChaptersDto extends PaginationDto {
  // asc: chương cũ trước (mặc định), desc: chương mới trước
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn(['asc', 'desc'])
  order?: 'asc' | 'desc';

  // Khu quản trị truyền true để lấy cả chương đang ẩn
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true' || value === '1')
  @IsBoolean()
  includeHidden?: boolean;
}
