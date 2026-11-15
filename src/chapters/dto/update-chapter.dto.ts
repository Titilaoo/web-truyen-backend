import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class UpdateChapterDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  number?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  // Truyện chữ (Novel)
  @IsOptional()
  @IsString()
  content?: string;

  // Truyện tranh (Comic): truyền vào thì thay thế toàn bộ danh sách trang
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  pages?: string[];

  // Ẩn/hiện chương (true = ẩn khỏi danh sách công khai)
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  isHidden?: boolean;
}
