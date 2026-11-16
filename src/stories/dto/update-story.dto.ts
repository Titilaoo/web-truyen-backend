import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

const STORY_TYPES = ['Comic', 'Novel'] as const;
const STORY_STATUSES = ['Ongoing', 'Completed', 'Hiatus'] as const;

export class UpdateStoryDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title?: string;

  // Không bắt buộc: đổi title mà bỏ trống slug thì slug được tạo lại
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  alternativeTitle?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3000)
  summary?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  cover?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  author?: string;

  @IsOptional()
  @IsIn(STORY_TYPES)
  type?: (typeof STORY_TYPES)[number];

  @IsOptional()
  @IsIn(STORY_STATUSES)
  status?: (typeof STORY_STATUSES)[number];

  // true = đăng công khai, false = chuyển về nháp
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  isPublished?: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(5)
  rating?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  totalViews?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  bookmarkCount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  totalChapters?: number;

  // Truyền vào thì danh sách thể loại trong story_genres được thay thế toàn bộ
  @IsOptional()
  @Transform(({ value }) =>
    Array.isArray(value) ? value.map((item) => String(item).trim()) : value,
  )
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  genreIds?: string[];
}
