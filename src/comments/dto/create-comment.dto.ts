import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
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
}
