import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { toSlug } from '../common/utils/slug';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { QueryGenreDto } from './dto/query-genre.dto';

const MAX_SLUG_LENGTH = 100;

const GENRE_SELECT = {
  id: true,
  name: true,
  slug: true,
} as const;

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  // Danh sách thể loại dùng cho bộ lọc (công khai)
  async findAll(query: QueryGenreDto) {
    const keyword = query.q?.trim();

    return this.prisma.genres.findMany({
      where: keyword
        ? {
            OR: [
              { name: { contains: keyword } },
              { slug: { contains: keyword } },
            ],
          }
        : undefined,
      orderBy: { name: 'asc' },
      select: GENRE_SELECT,
    });
  }

  // Chi tiết một thể loại (công khai)
  async findOne(id: string) {
    const genre = await this.prisma.genres.findUnique({
      where: { id },
      select: GENRE_SELECT,
    });

    if (!genre) {
      throw new NotFoundException('Không tìm thấy thể loại');
    }

    return genre;
  }

  // Admin thêm thể loại mới
  async create(createGenreDto: CreateGenreDto) {
    const name = createGenreDto.name.trim();
    const baseSlug = toSlug(name, MAX_SLUG_LENGTH);

    if (!baseSlug) {
      throw new BadRequestException('Tên thể loại không hợp lệ');
    }

    await this.assertNameAvailable(name);

    const slug = createGenreDto.slug
      ? await this.assertSlugAvailable(
          toSlug(createGenreDto.slug, MAX_SLUG_LENGTH),
        )
      : await this.buildUniqueSlug(baseSlug);

    if (!slug) {
      throw new BadRequestException('Slug thể loại không hợp lệ');
    }

    return this.prisma.genres.create({
      data: {
        id: randomUUID(),
        name,
        slug,
      },
      select: GENRE_SELECT,
    });
  }

  // Admin cập nhật thể loại
  async update(id: string, updateGenreDto: UpdateGenreDto) {
    const genre = await this.prisma.genres.findUnique({
      where: { id },
      select: { id: true, name: true },
    });

    if (!genre) {
      throw new NotFoundException('Không tìm thấy thể loại');
    }

    const data: { name?: string; slug?: string } = {};

    if (updateGenreDto.name !== undefined) {
      const name = updateGenreDto.name.trim();

      if (name !== genre.name) {
        await this.assertNameAvailable(name, id);
        data.name = name;
      }
    }

    if (updateGenreDto.slug !== undefined) {
      const slug = await this.assertSlugAvailable(
        toSlug(updateGenreDto.slug, MAX_SLUG_LENGTH),
        id,
      );

      if (!slug) {
        throw new BadRequestException('Slug thể loại không hợp lệ');
      }

      data.slug = slug;
    } else if (data.name !== undefined) {
      // Đổi tên mà không truyền slug thì slug được tạo lại theo tên mới
      const slug = await this.buildUniqueSlug(
        toSlug(data.name, MAX_SLUG_LENGTH),
        id,
      );

      if (!slug) {
        throw new BadRequestException('Tên thể loại không hợp lệ');
      }

      data.slug = slug;
    }

    return this.prisma.genres.update({
      where: { id },
      data,
      select: GENRE_SELECT,
    });
  }

  // Admin xóa thể loại (story_genres liên quan bị xóa theo cascade)
  async delete(id: string) {
    const genre = await this.prisma.genres.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!genre) {
      throw new NotFoundException('Không tìm thấy thể loại');
    }

    return this.prisma.genres.delete({
      where: { id },
      select: GENRE_SELECT,
    });
  }

  private async assertNameAvailable(name: string, excludeId?: string) {
    const existing = await this.prisma.genres.findFirst({
      where: {
        name,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Thể loại đã tồn tại');
    }
  }

  private async assertSlugAvailable(slug: string, excludeId?: string) {
    if (!slug) {
      return slug;
    }

    const existing = await this.prisma.genres.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Slug thể loại đã tồn tại');
    }

    return slug;
  }

  private async buildUniqueSlug(baseSlug: string, excludeId?: string) {
    if (!baseSlug) {
      return baseSlug;
    }

    let slug = baseSlug;
    let suffix = 1;

    while (await this.slugExists(slug, excludeId)) {
      suffix += 1;
      slug = `${baseSlug.slice(
        0,
        MAX_SLUG_LENGTH - String(suffix).length - 1,
      )}-${suffix}`;
    }

    return slug;
  }

  private async slugExists(slug: string, excludeId?: string) {
    const existing = await this.prisma.genres.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    return Boolean(existing);
  }
}
