import { BadRequestException, Injectable, Logger } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { UpdateSiteSettingsDto } from './dto/update-site-settings.dto';

const SETTINGS_ID = 'main';

@Injectable()
export class SettingsService {
  private readonly logger = new Logger(SettingsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
  ) {}

  async getPublicSettings() {
    const settings = await this.prisma.site_settings.findUnique({
      where: { id: SETTINGS_ID },
      select: { facebook_page_url: true, banner_image_url: true },
    });

    return {
      facebookPageUrl: settings?.facebook_page_url ?? null,
      bannerImageUrl: settings?.banner_image_url ?? null,
    };
  }

  async update(updateSiteSettingsDto: UpdateSiteSettingsDto) {
    // Trường nào không gửi lên thì giữ nguyên giá trị đang lưu
    const facebookPageUrl =
      updateSiteSettingsDto.facebookPageUrl === undefined
        ? undefined
        : this.normalizeFacebookPageUrl(updateSiteSettingsDto.facebookPageUrl);
    const bannerImageUrl =
      updateSiteSettingsDto.bannerImageUrl === undefined
        ? undefined
        : this.normalizeBannerImageUrl(updateSiteSettingsDto.bannerImageUrl);

    const current = await this.prisma.site_settings.findUnique({
      where: { id: SETTINGS_ID },
      select: { facebook_page_url: true, banner_image_url: true },
    });

    const next = {
      facebook_page_url:
        facebookPageUrl === undefined
          ? (current?.facebook_page_url ?? null)
          : facebookPageUrl,
      banner_image_url:
        bannerImageUrl === undefined
          ? (current?.banner_image_url ?? null)
          : bannerImageUrl,
    };

    await this.prisma.site_settings.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, ...next },
      update: next,
    });

    // Banner cũ bị thay: xoá file trên R2 để không để lại ảnh thừa
    const previousBanner = current?.banner_image_url ?? null;
    if (
      previousBanner &&
      previousBanner !== next.banner_image_url &&
      /^https?:\/\//i.test(previousBanner)
    ) {
      await this.deleteOldBanner(previousBanner);
    }

    return {
      facebookPageUrl: next.facebook_page_url,
      bannerImageUrl: next.banner_image_url,
    };
  }

  // Xoá banner cũ là việc dọn dẹp: lỗi xoá không được làm hỏng thao tác lưu cài đặt
  private async deleteOldBanner(url: string) {
    try {
      await this.uploads.deleteImageByUrl(url);
    } catch (error) {
      this.logger.warn(
        `Không xoá được banner cũ trên R2 (${url}): ${(error as Error).message}`,
      );
    }
  }

  // Chấp nhận cả URL không có protocol, nhưng chỉ cho phép domain Facebook.
  private normalizeFacebookPageUrl(value?: string | null): string | null {
    const raw = value?.trim();
    if (!raw) return null;

    const withProtocol = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw)
      ? raw
      : `https://${raw}`;

    let url: URL;
    try {
      url = new URL(withProtocol);
    } catch {
      throw new BadRequestException('URL fanpage Facebook không hợp lệ');
    }

    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new BadRequestException('URL fanpage phải dùng http hoặc https');
    }

    const hostname = url.hostname.toLowerCase().replace(/^www\./, '');
    const isFacebook =
      hostname === 'facebook.com' ||
      hostname.endsWith('.facebook.com') ||
      hostname === 'fb.com' ||
      hostname.endsWith('.fb.com');

    if (!isFacebook) {
      throw new BadRequestException(
        'URL fanpage phải thuộc domain facebook.com hoặc fb.com',
      );
    }

    url.hash = '';
    return url.toString();
  }

  // Ảnh banner: nhận URL tuyệt đối http(s) hoặc đường dẫn nội bộ trong thư mục public.
  private normalizeBannerImageUrl(value?: string | null): string | null {
    const raw = value?.trim();
    if (!raw) return null;

    // Ảnh đặt sẵn trong /public của web, ví dụ /b2.png
    if (raw.startsWith('/')) {
      if (raw.startsWith('//')) {
        throw new BadRequestException('Đường dẫn ảnh banner không hợp lệ');
      }

      return raw;
    }

    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      throw new BadRequestException(
        'URL ảnh banner không hợp lệ (cần link http/https hoặc đường dẫn bắt đầu bằng /)',
      );
    }

    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new BadRequestException('URL ảnh banner phải dùng http hoặc https');
    }

    return url.toString();
  }
}
