import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateSiteSettingsDto {
  @IsOptional()
  @IsString()
  @MaxLength(500)
  facebookPageUrl?: string | null;

  // Ảnh banner trang chủ: URL http(s) hoặc đường dẫn nội bộ bắt đầu bằng "/"
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  bannerImageUrl?: string | null;
}
