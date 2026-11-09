import { IsOptional, IsString, MaxLength } from 'class-validator';

export class QueryGenreDto {
  // Từ khóa lọc theo tên hoặc slug
  @IsOptional()
  @IsString()
  @MaxLength(100)
  q?: string;
}
