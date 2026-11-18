import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

// Trần số chương mỗi lần nhập, khớp với giới hạn của service
export const MAX_IMPORT_CHAPTERS = 1500;
export const MAX_CHAPTER_CONTENT_LENGTH = 1_500_000; // ~1,5 triệu ký tự / chương

export class ImportChapterItemDto {
  // Bỏ trống thì tự đặt "Chương N" theo thứ tự
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @IsString()
  @IsNotEmpty({ message: 'Chương chưa có nội dung' })
  @MaxLength(MAX_CHAPTER_CONTENT_LENGTH)
  content!: string;
}

export class ImportNovelTextDto {
  @IsString()
  @IsNotEmpty()
  storyId!: string;

  // Số chương bắt đầu (bỏ trống = nối tiếp chương cuối của truyện)
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  startNumber?: number;

  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  isHidden?: boolean;

  @IsArray()
  @ArrayMinSize(1, { message: 'Cần ít nhất 1 chương có nội dung' })
  @ArrayMaxSize(MAX_IMPORT_CHAPTERS, {
    message: `Mỗi lần chỉ nhập tối đa ${MAX_IMPORT_CHAPTERS} chương`,
  })
  @ValidateNested({ each: true })
  @Type(() => ImportChapterItemDto)
  chapters!: ImportChapterItemDto[];
}
