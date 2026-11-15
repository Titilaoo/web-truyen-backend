import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

const STORY_TYPES = ['Comic', 'Novel'] as const;
const STORY_STATUSES = ['Ongoing', 'Completed', 'Hiatus'] as const;
const SORT_FIELDS = [
  'newest',
  'updated',
  'popular',
  'rating',
  'title',
] as const;

// "comic" / "COMIC" / "Comic" đều được chấp nhận
const toEnumCase = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
};

export class QueryStoriesDto extends PaginationDto {
  // Từ khóa tìm theo tiêu đề, tên khác, tác giả hoặc slug
  @IsOptional()
  @IsString()
  @MaxLength(255)
  search?: string;

  // Alias của search (frontend đang dùng ?q=)
  @IsOptional()
  @IsString()
  @MaxLength(255)
  q?: string;

  // Slug hoặc tên thể loại, nhiều giá trị cách nhau bằng dấu phẩy
  @IsOptional()
  @IsString()
  @MaxLength(255)
  genre?: string;

  @IsOptional()
  @Transform(toEnumCase)
  @IsIn(STORY_TYPES)
  type?: (typeof STORY_TYPES)[number];

  @IsOptional()
  @Transform(toEnumCase)
  @IsIn(STORY_STATUSES)
  status?: (typeof STORY_STATUSES)[number];

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn([...SORT_FIELDS, 'views', 'az'])
  sort?: (typeof SORT_FIELDS)[number] | 'views' | 'az';

  // Khu quản trị truyền true để thấy cả truyện nháp
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  includeDrafts?: boolean;
}
