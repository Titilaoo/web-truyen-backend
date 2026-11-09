import { IsInt, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class RateStoryDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  score: number;
}
