import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateBookmarkDto {
  // Id hoặc slug của truyện cần bookmark
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  storyId: string;
}
