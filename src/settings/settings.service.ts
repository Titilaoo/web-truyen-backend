import { BadRequestException, Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { UpdateSiteSettingsDto } from './dto/update-site-settings.dto';

const SETTINGS_ID = 'main';

@Injectable()
export class SettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getPublicSettings() {
    const settings = await this.prisma.site_settings.findUnique({
      where: { id: SETTINGS_ID },
      select: { facebook_page_url: true },
    });

    return {
      facebookPageUrl: settings?.facebook_page_url ?? null,
    };
  }

  async update(updateSiteSettingsDto: UpdateSiteSettingsDto) {
    const facebookPageUrl = this.normalizeFacebookPageUrl(
      updateSiteSettingsDto.facebookPageUrl,
    );

    await this.prisma.site_settings.upsert({
      where: { id: SETTINGS_ID },
      create: {
        id: SETTINGS_ID,
        facebook_page_url: facebookPageUrl,
      },
      update: {
        facebook_page_url: facebookPageUrl,
      },
    });

    return { facebookPageUrl };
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
}
