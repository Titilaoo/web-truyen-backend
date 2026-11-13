import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateReportDto {
  @IsIn(['chapter', 'comment'])
  targetType: 'chapter' | 'comment';

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  targetId: string;

  @IsString()
  @IsNotEmpty({ message: 'Vui lòng chọn lý do báo cáo' })
  @MaxLength(100)
  reason: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  details?: string;
}
