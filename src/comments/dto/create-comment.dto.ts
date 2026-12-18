import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty({ message: 'Nội dung bình luận không được để trống' })
  @MaxLength(2000)
  content: string;

  // Id chương nếu đây là bình luận riêng của chương; bỏ trống = bình luận chung của truyện
  @IsOptional()
  @IsString()
  @MaxLength(50)
  chapterId?: string;

  // Id bình luận gốc nếu đây là câu trả lời
  @IsOptional()
  @IsString()
  @MaxLength(50)
  parentId?: string;

  // Vị trí đọc trong chương (phần trăm 0-100) lúc bình luận
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(100)
  position?: number;

  // Vị trí ngang trong vùng đọc (phần trăm 0-100) khi bình luận bằng chuột phải
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(100)
  positionX?: number;
}
