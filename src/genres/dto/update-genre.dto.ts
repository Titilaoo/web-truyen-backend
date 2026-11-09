import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateGenreDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  // Không bắt buộc: nếu đổi name mà bỏ trống slug, slug sẽ được tạo lại từ name mới
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  slug?: string;
}
