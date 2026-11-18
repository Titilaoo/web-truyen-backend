import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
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

export class EpubChapterSelectionDto {
  // Vị trí chương trong kết quả xem trước
  @Type(() => Number)
  @IsInt()
  @Min(0)
  index!: number;

  // Cho phép sửa tiêu đề trước khi nhập
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  // Số chương tuỳ chỉnh; bỏ trống thì đánh số liên tiếp từ startNumber
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  number?: number;
}

export class CommitEpubImportDto {
  @IsString()
  @IsNotEmpty()
  storyId!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  startNumber?: number;

  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  isHidden?: boolean;

  // Danh sách chương được chọn; bỏ trống = nhập toàn bộ kết quả đã đọc
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(1500)
  @ValidateNested({ each: true })
  @Type(() => EpubChapterSelectionDto)
  chapters?: EpubChapterSelectionDto[];
}
