import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional } from 'class-validator';

import { PaginationDto } from '../../common/types/pagination.dto';

const NOTIFICATION_TYPES = ['new_chapter', 'comment_reply', 'system'] as const;

// ?isRead=true / false / 1 / 0 đều được chấp nhận
const toBoolean = ({ value }: { value: unknown }) => {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim().toLowerCase();

    if (trimmed === 'true' || trimmed === '1') {
      return true;
    }

    if (trimmed === 'false' || trimmed === '0') {
      return false;
    }
  }

  return value;
};

export class QueryNotificationsDto extends PaginationDto {
  // Lọc theo trạng thái đã đọc
  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  isRead?: boolean;

  // Lọc theo loại thông báo
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsIn(NOTIFICATION_TYPES)
  type?: (typeof NOTIFICATION_TYPES)[number];
}
