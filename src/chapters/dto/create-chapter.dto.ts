import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateChapterDto {
  // Bỏ trống thì tự lấy số chương kế tiếp của truyện
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  number?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  // Truyện chữ (Novel): nội dung chương
  @IsOptional()
  @IsString()
  content?: string;

  // Truyện tranh (Comic): danh sách ảnh của chương
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  pages?: string[];
}
