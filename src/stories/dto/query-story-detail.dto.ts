import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

// Danh sách chương của truyện có thể rất dài: chi tiết truyện chỉ trả một trang
export class QueryStoryDetailDto {
  // Khu quản trị truyền true để thấy cả chương đang ẩn
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true' || value === '1')
  @IsBoolean()
  includeHidden?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  chaptersPage?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  chaptersLimit?: number = 50;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn(['asc', 'desc'])
  chaptersOrder?: 'asc' | 'desc' = 'asc';
}
