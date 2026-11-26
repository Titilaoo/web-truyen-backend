import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { Prisma } from '../generated/prisma/client';
import { toSlug } from '../common/utils/slug';
import { CreateStoryDto } from './dto/create-story.dto';
import { UpdateStoryDto } from './dto/update-story.dto';
import { QueryStoriesDto } from './dto/query-stories.dto';

const MAX_SLUG_LENGTH = 255;

const STORY_SELECT = {
  id: true,
  slug: true,
  title: true,
  alternative_title: true,
  summary: true,
  cover: true,
  author: true,
  status: true,
  story_type: true,
  rating: true,
  rating_average: true,
  total_views: true,
  bookmark_count: true,
  total_chapters: true,
  created_at: true,
  last_updated: true,
  is_published: true,
  story_genres: {
    select: {
      genres: { select: { id: true, name: true, slug: true } },
    },
  },
  _count: { select: { ratings: true } },
} as const;

// Danh sách truyện kèm tối đa 2 chương mới nhất để hiển thị trên card
const STORY_LIST_SELECT = {
  ...STORY_SELECT,
  chapters: {
    where: { is_hidden: false },
    select: { id: true, number: true, title: true, created_at: true },
    orderBy: { number: 'desc' as const },
    take: 2,
  },
} as const;

// Mục lục trả theo từng trang: không kéo toàn bộ chương của truyện dài
const CHAPTER_SUMMARY_SELECT = {
  id: true,
  number: true,
  title: true,
  created_at: true,
  is_hidden: true,
} as const;

const LATEST_CHAPTER_SELECT = {
  id: true,
  number: true,
  title: true,
  created_at: true,
} as const;

type StoryPayload = Prisma.storiesGetPayload<{ select: typeof STORY_SELECT }>;
type StoryListPayload = Prisma.storiesGetPayload<{
  select: typeof STORY_LIST_SELECT;
}>;
type StoryChapterSummary = StoryListPayload['chapters'][number];

@Injectable()
export class StoriesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
  ) {}

  // Danh sách truyện có phân trang + bộ lọc (công khai)
  async findAll(query: QueryStoriesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const where = await this.buildWhere(query);

    if (where === null) {
      return {
        items: [],
        meta: { page, limit, total: 0, totalPages: 0 },
      };
    }

    const [stories, total] = await Promise.all([
      this.prisma.stories.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: this.buildOrderBy(query.sort),
        select: STORY_LIST_SELECT,
      }),
      this.prisma.stories.count({ where }),
    ]);

    return {
      items: stories.map((story) =>
        this.toStoryResponse(story, story.chapters),
      ),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Chi tiết truyện theo slug, kèm một trang danh sách chương rút gọn.
  // Truyện dài không còn trả toàn bộ mục lục trong một response.
  // includeHidden = true dành cho khu quản trị (thấy cả chương đang ẩn)
  async findOneBySlug(
    slug: string,
    options: {
      includeHidden?: boolean;
      chaptersPage?: number;
      chaptersLimit?: number;
      chaptersOrder?: 'asc' | 'desc';
    } = {},
  ) {
    const story = await this.prisma.stories.findUnique({
      where: { slug },
      select: STORY_SELECT,
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    const includeHidden = options.includeHidden ?? false;
    const page = Math.max(1, Math.floor(options.chaptersPage ?? 1));
    const limit = Math.min(
      Math.max(1, Math.floor(options.chaptersLimit ?? 50)),
      200,
    );
    const where: Prisma.chaptersWhereInput = {
      story_id: story.id,
      ...(includeHidden ? {} : { is_hidden: false }),
    };

    const [chapters, total, latestChapters] = await Promise.all([
      this.prisma.chapters.findMany({
        where,
        orderBy: {
          number: options.chaptersOrder === 'desc' ? 'desc' : 'asc',
        },
        skip: (page - 1) * limit,
        take: limit,
        select: CHAPTER_SUMMARY_SELECT,
      }),
      this.prisma.chapters.count({ where }),
      // Chương mới nhất phải đúng cả khi trang mục lục đang xem không phải trang cuối
      this.prisma.chapters.findMany({
        where,
        orderBy: { number: 'desc' },
        take: 2,
        select: LATEST_CHAPTER_SELECT,
      }),
    ]);

    return {
      ...this.toStoryResponse(story, latestChapters),
      chapters: chapters.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        createdAt: chapter.created_at,
        isHidden: chapter.is_hidden,
      })),
      chaptersMeta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Admin tạo truyện
  async create(createStoryDto: CreateStoryDto) {
    const title = createStoryDto.title.trim();
    const slug = toSlug(createStoryDto.slug ?? title, MAX_SLUG_LENGTH);

    if (!slug) {
      throw new BadRequestException('Tiêu đề truyện không hợp lệ');
    }

    await this.assertTitleAvailable(title);
    await this.assertSlugAvailable(slug);

    const genreIds = createStoryDto.genreIds?.length
      ? await this.resolveGenreIds(createStoryDto.genreIds)
      : [];

    const story = await this.prisma.stories.create({
      data: {
        id: randomUUID(),
        slug,
        title,
        alternative_title: createStoryDto.alternativeTitle,
        summary: createStoryDto.summary,
        cover: createStoryDto.cover,
        author: createStoryDto.author,
        status: createStoryDto.status ?? 'Ongoing',
        story_type: createStoryDto.type ?? 'Comic',
        rating: createStoryDto.rating,
        total_views:
          createStoryDto.totalViews === undefined
            ? undefined
            : BigInt(createStoryDto.totalViews),
        bookmark_count: createStoryDto.bookmarkCount,
        total_chapters: createStoryDto.totalChapters,
        is_published: createStoryDto.isPublished ?? true,
        created_at: new Date(),
        last_updated: new Date(),
        story_genres: {
          create: genreIds.map((genreId) => ({
            id: randomUUID(),
            genres: { connect: { id: genreId } },
          })),
        },
      },
      select: STORY_SELECT,
    });

    return this.toStoryResponse(story);
  }

  // Công khai: tăng lượt xem của truyện theo slug
  async incrementViewsBySlug(slug: string) {
    const story = await this.prisma.stories.findUnique({
      where: { slug },
      select: { id: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    const totalViews = await this.incrementViewsById(story.id);

    return { id: story.id, slug, totalViews };
  }

  // Tăng lượt xem của truyện, dùng chung cho xem chương và API tăng view
  async incrementViewsById(storyId: string) {
    const story = await this.prisma.stories.update({
      where: { id: storyId },
      data: { total_views: { increment: 1 } },
      select: { total_views: true },
    });

    // Cột total_views cho phép NULL: bản ghi cũ NULL + 1 vẫn là NULL
    if (story.total_views === null) {
      const fixed = await this.prisma.stories.update({
        where: { id: storyId },
        data: { total_views: 1 },
        select: { total_views: true },
      });

      return Number(fixed.total_views ?? 0);
    }

    return Number(story.total_views);
  }

  // Admin cập nhật truyện (PATCH theo id)
  async update(id: string, updateStoryDto: UpdateStoryDto) {
    await this.ensureExists(id);

    const data: Prisma.storiesUpdateInput = { last_updated: new Date() };

    if (updateStoryDto.title !== undefined) {
      const title = updateStoryDto.title.trim();
      const current = await this.prisma.stories.findUnique({
        where: { id },
        select: { title: true },
      });

      if (title !== current?.title) {
        await this.assertTitleAvailable(title, id);
        data.title = title;

        // Đổi tiêu đề mà không truyền slug thì slug tạo lại theo tiêu đề mới
        if (updateStoryDto.slug === undefined) {
          const slug = toSlug(title, MAX_SLUG_LENGTH);

          if (!slug) {
            throw new BadRequestException('Tiêu đề truyện không hợp lệ');
          }

          await this.assertSlugAvailable(slug, id);
          data.slug = slug;
        }
      }
    }

    if (updateStoryDto.slug !== undefined) {
      const slug = toSlug(updateStoryDto.slug, MAX_SLUG_LENGTH);

      if (!slug) {
        throw new BadRequestException('Slug truyện không hợp lệ');
      }

      await this.assertSlugAvailable(slug, id);
      data.slug = slug;
    }

    if (updateStoryDto.alternativeTitle !== undefined) {
      data.alternative_title = updateStoryDto.alternativeTitle;
    }
    if (updateStoryDto.summary !== undefined) {
      data.summary = updateStoryDto.summary;
    }
    if (updateStoryDto.cover !== undefined) {
      data.cover = updateStoryDto.cover;
    }
    if (updateStoryDto.author !== undefined) {
      data.author = updateStoryDto.author;
    }
    if (updateStoryDto.type !== undefined) {
      data.story_type = updateStoryDto.type;
    }
    if (updateStoryDto.status !== undefined) {
      data.status = updateStoryDto.status;
    }
    if (updateStoryDto.isPublished !== undefined) {
      data.is_published = updateStoryDto.isPublished;
    }
    if (updateStoryDto.rating !== undefined) {
      data.rating = updateStoryDto.rating;
    }
    if (updateStoryDto.totalViews !== undefined) {
      data.total_views = BigInt(updateStoryDto.totalViews);
    }
    if (updateStoryDto.bookmarkCount !== undefined) {
      data.bookmark_count = updateStoryDto.bookmarkCount;
    }
    if (updateStoryDto.totalChapters !== undefined) {
      data.total_chapters = updateStoryDto.totalChapters;
    }

    // Truyền genreIds thì thay thế toàn bộ thể loại hiện có trong story_genres
    if (updateStoryDto.genreIds !== undefined) {
      const genreIds = await this.resolveGenreIds(updateStoryDto.genreIds);

      const story = await this.prisma.$transaction(async (tx) => {
        await tx.story_genres.deleteMany({ where: { story_id: id } });

        if (genreIds.length) {
          await tx.story_genres.createMany({
            data: genreIds.map((genreId) => ({
              id: randomUUID(),
              story_id: id,
              genre_id: genreId,
            })),
          });
        }

        return tx.stories.update({
          where: { id },
          data,
          select: STORY_SELECT,
        });
      });

      return this.toStoryResponse(story);
    }

    const story = await this.prisma.stories.update({
      where: { id },
      data,
      select: STORY_SELECT,
    });

    return this.toStoryResponse(story);
  }

  // Admin xóa truyện (chương, thể loại, bookmark... bị xóa theo cascade)
  async delete(id: string) {
    await this.ensureExists(id);

    // Lấy ảnh trang + bản TXT của toàn bộ chương trước khi cascade xoá mất
    const chapters = await this.prisma.chapters.findMany({
      where: { story_id: id },
      select: { pages: true, content_txt_url: true },
    });

    const story = await this.prisma.stories.delete({
      where: { id },
      select: STORY_SELECT,
    });

    // DB đã xoá xong thì dọn ảnh trang + TXT chương trên R2
    // (lỗi từng file không chặn xoá truyện)
    await this.deletePageImages([
      ...chapters.flatMap((chapter) => this.toPages(chapter.pages)),
      ...chapters.flatMap((chapter) =>
        chapter.content_txt_url ? [chapter.content_txt_url] : [],
      ),
    ]);

    return this.toStoryResponse(story);
  }

  // Cột pages là JSON: chỉ lấy các phần tử dạng chuỗi
  private toPages(value: Prisma.JsonValue): string[] {
    return Array.isArray(value)
      ? value.filter((page): page is string => typeof page === 'string')
      : [];
  }

  private async deletePageImages(urls: string[]) {
    if (!urls.length) return;

    await Promise.allSettled(
      urls.map((url) => this.uploads.deleteImageByUrl(url)),
    );
  }

  private async buildWhere(
    query: QueryStoriesDto,
  ): Promise<Prisma.storiesWhereInput | null> {
    // Truyện nháp chỉ hiện khi khu quản trị yêu cầu rõ ràng
    const and: Prisma.storiesWhereInput[] = query.includeDrafts
      ? []
      : [{ is_published: true }];
    const search = (query.search ?? query.q)?.trim();

    if (search) {
      and.push({
        OR: [
          { title: { contains: search } },
          { alternative_title: { contains: search } },
          { author: { contains: search } },
          { slug: { contains: search } },
        ],
      });
    }

    if (query.type) {
      and.push({ story_type: query.type });
    }

    if (query.status) {
      and.push({ status: query.status });
    }

    const genreValues =
      query.genre
        ?.split(',')
        .map((value) => value.trim())
        .filter(Boolean) ?? [];

    if (genreValues.length) {
      const { ids, missing } = await this.matchGenres(genreValues);

      // Lọc theo thể loại không tồn tại thì không truyện nào khớp
      if (missing.length) {
        return null;
      }

      for (const genreId of ids) {
        and.push({ story_genres: { some: { genre_id: genreId } } });
      }
    }

    return and.length ? { AND: and } : {};
  }

  private buildOrderBy(
    sort?: QueryStoriesDto['sort'],
  ): Prisma.storiesOrderByWithRelationInput[] {
    switch (sort) {
      case 'newest':
        return [{ created_at: 'desc' }, { id: 'asc' }];
      case 'popular':
      case 'views':
        return [{ total_views: 'desc' }, { id: 'asc' }];
      case 'rating':
        return [{ rating_average: 'desc' }, { id: 'asc' }];
      case 'title':
      case 'az':
        return [{ title: 'asc' }];
      default:
        return [{ last_updated: 'desc' }, { id: 'asc' }];
    }
  }

  // Tìm thể loại theo id, slug hoặc tên (không phân biệt hoa thường)
  private async matchGenres(values: string[]) {
    const genres = await this.prisma.genres.findMany({
      select: { id: true, name: true, slug: true },
    });

    const ids: string[] = [];
    const missing: string[] = [];

    for (const value of values) {
      const key = value.toLowerCase();
      const match = genres.find(
        (genre) =>
          genre.id === value ||
          genre.slug.toLowerCase() === key ||
          genre.name.toLowerCase() === key,
      );

      if (!match) {
        missing.push(value);
      } else if (!ids.includes(match.id)) {
        ids.push(match.id);
      }
    }

    return { ids, missing };
  }

  private async resolveGenreIds(values: string[]) {
    const { ids, missing } = await this.matchGenres(values);

    if (missing.length) {
      throw new BadRequestException(
        `Không tìm thấy thể loại: ${missing.join(', ')}`,
      );
    }

    return ids;
  }

  private async ensureExists(id: string) {
    const story = await this.prisma.stories.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }
  }

  private async assertTitleAvailable(title: string, excludeId?: string) {
    const existing = await this.prisma.stories.findFirst({
      where: {
        title,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Truyện đã tồn tại');
    }
  }

  private async assertSlugAvailable(slug: string, excludeId?: string) {
    const existing = await this.prisma.stories.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('Slug truyện đã tồn tại');
    }
  }

  private toStoryResponse(
    story: StoryPayload,
    latestChapters: StoryChapterSummary[] = [],
  ) {
    return {
      id: story.id,
      slug: story.slug,
      title: story.title,
      alternativeTitle: story.alternative_title,
      summary: story.summary,
      cover: story.cover,
      author: story.author,
      type: story.story_type,
      status: story.status,
      rating: Number(story.rating ?? 0),
      ratingAverage: Number(story.rating_average ?? 0),
      ratingCount: story._count.ratings,
      totalViews: Number(story.total_views ?? 0),
      bookmarkCount: story.bookmark_count ?? 0,
      totalChapters: story.total_chapters ?? 0,
      genres: story.story_genres
        .map((storyGenre) => storyGenre.genres)
        .sort((a, b) => a.name.localeCompare(b.name)),
      latestChapters: latestChapters.map((chapter) => ({
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        createdAt: chapter.created_at,
      })),
      createdAt: story.created_at,
      lastUpdated: story.last_updated,
      isPublished: story.is_published,
    };
  }

}
