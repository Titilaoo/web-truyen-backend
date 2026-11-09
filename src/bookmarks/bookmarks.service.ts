import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { PaginationDto } from '../common/types/pagination.dto';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';

// Thông tin truyện trả kèm bookmark (đủ cho card ở trang /bookmarks)
const BOOKMARK_STORY_SELECT = {
  id: true,
  slug: true,
  title: true,
  cover: true,
  author: true,
  story_type: true,
  status: true,
  rating_average: true,
  total_views: true,
  bookmark_count: true,
  story_genres: {
    select: { genres: { select: { id: true, name: true, slug: true } } },
  },
} as const;

type BookmarkStoryPayload = Prisma.storiesGetPayload<{
  select: typeof BOOKMARK_STORY_SELECT;
}>;

@Injectable()
export class BookmarksService {
  constructor(private readonly prisma: PrismaService) {}

  // Danh sách truyện đã bookmark của chính mình, mới nhất trước
  async findAll(userId: number, paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;

    const [bookmarks, total] = await Promise.all([
      this.prisma.bookmarks.findMany({
        where: { user_id: userId },
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          created_at: true,
          last_updated: true,
          stories: { select: BOOKMARK_STORY_SELECT },
        },
      }),
      this.prisma.bookmarks.count({ where: { user_id: userId } }),
    ]);

    return {
      items: bookmarks.map((bookmark) => ({
        id: bookmark.id,
        createdAt: bookmark.created_at,
        lastUpdated: bookmark.last_updated,
        story: this.toStorySummary(bookmark.stories),
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Thêm bookmark (idempotent: gọi lại không tạo trùng)
  async create(userId: number, createBookmarkDto: CreateBookmarkDto) {
    const story = await this.resolveStory(createBookmarkDto.storyId);

    const existing = await this.prisma.bookmarks.findUnique({
      where: {
        user_id_story_id: { user_id: userId, story_id: story.id },
      },
      select: { id: true, created_at: true },
    });

    if (existing) {
      return {
        bookmarked: true,
        created: false,
        id: existing.id,
        createdAt: existing.created_at,
        story: this.toStorySummary(story),
      };
    }

    const bookmark = await this.prisma.$transaction(async (tx) => {
      const created = await tx.bookmarks.create({
        data: {
          id: randomUUID(),
          user_id: userId,
          story_id: story.id,
          created_at: new Date(),
          last_updated: new Date(),
        },
        select: { id: true, created_at: true },
      });

      await this.syncStoryBookmarkCount(tx, story.id);

      return created;
    });

    return {
      bookmarked: true,
      created: true,
      id: bookmark.id,
      createdAt: bookmark.created_at,
      story: this.toStorySummary(story),
    };
  }

  // Kiểm tra truyện đã được bookmark chưa
  async check(userId: number, storyIdOrSlug: string) {
    const story = await this.resolveStory(storyIdOrSlug);

    const bookmark = await this.prisma.bookmarks.findUnique({
      where: {
        user_id_story_id: { user_id: userId, story_id: story.id },
      },
      select: { id: true },
    });

    return { bookmarked: Boolean(bookmark) };
  }

  // Xoá bookmark (idempotent: chưa bookmark thì deleted = false)
  async remove(userId: number, storyIdOrSlug: string) {
    const story = await this.resolveStory(storyIdOrSlug);

    const bookmark = await this.prisma.bookmarks.findUnique({
      where: {
        user_id_story_id: { user_id: userId, story_id: story.id },
      },
      select: { id: true },
    });

    if (!bookmark) {
      return { bookmarked: false, deleted: false };
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.bookmarks.delete({ where: { id: bookmark.id } });
      await this.syncStoryBookmarkCount(tx, story.id);
    });

    return { bookmarked: false, deleted: true };
  }

  private async resolveStory(storyIdOrSlug: string) {
    const story = await this.prisma.stories.findFirst({
      where: { OR: [{ id: storyIdOrSlug }, { slug: storyIdOrSlug }] },
      select: BOOKMARK_STORY_SELECT,
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    return story;
  }

  // Cập nhật cột bookmark_count của truyện theo số bookmark thực tế
  private async syncStoryBookmarkCount(
    tx: Prisma.TransactionClient,
    storyId: string,
  ) {
    const bookmarkCount = await tx.bookmarks.count({
      where: { story_id: storyId },
    });

    await tx.stories.update({
      where: { id: storyId },
      data: { bookmark_count: bookmarkCount },
    });
  }

  private toStorySummary(story: BookmarkStoryPayload) {
    return {
      id: story.id,
      slug: story.slug,
      title: story.title,
      cover: story.cover,
      author: story.author,
      type: story.story_type,
      status: story.status,
      ratingAverage: Number(story.rating_average ?? 0),
      totalViews: Number(story.total_views ?? 0),
      bookmarkCount: story.bookmark_count ?? 0,
      genres: story.story_genres
        .map((storyGenre) => storyGenre.genres)
        .sort((a, b) => a.name.localeCompare(b.name)),
    };
  }
}
