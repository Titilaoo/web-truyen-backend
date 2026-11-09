import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SaveHistoryDto {
  // Id hoặc slug của truyện
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  storyId: string;

  // Id của chương đang đọc (phải thuộc truyện trên)
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  chapterId: string;
}
