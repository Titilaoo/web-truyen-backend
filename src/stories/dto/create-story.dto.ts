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

export class CreateStoryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  // Không bắt buộc: bỏ trống thì slug được tạo từ title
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

  // Mặc định Comic nếu bỏ trống (cột story_type không có default trong DB)
  @IsOptional()
  @IsIn(STORY_TYPES)
  type?: (typeof STORY_TYPES)[number];

  @IsOptional()
  @IsIn(STORY_STATUSES)
  status?: (typeof STORY_STATUSES)[number];

  // false = lưu nháp (chỉ hiện trong khu quản trị). Mặc định đăng công khai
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

  // Id thể loại, ghi thẳng vào bảng nối story_genres (VD: ["a1b2", "c3d4"])
  // Linh hoạt nhận thêm slug hoặc tên thể loại
  @IsOptional()
  @Transform(({ value }) =>
    Array.isArray(value) ? value.map((item) => String(item).trim()) : value,
  )
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  genreIds?: string[];
}
