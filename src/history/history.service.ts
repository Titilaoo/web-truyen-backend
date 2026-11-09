import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { PaginationDto } from '../common/types/pagination.dto';
import { SaveHistoryDto } from './dto/save-history.dto';

// Thông tin truyện trả kèm lịch sử đọc
const HISTORY_STORY_SELECT = {
  id: true,
  slug: true,
  title: true,
  cover: true,
  author: true,
  story_type: true,
  status: true,
  total_chapters: true,
} as const;

const HISTORY_CHAPTER_SELECT = {
  id: true,
  number: true,
  title: true,
} as const;

const HISTORY_SELECT = {
  id: true,
  last_read_at: true,
  stories: { select: HISTORY_STORY_SELECT },
  chapters: { select: HISTORY_CHAPTER_SELECT },
} as const;

type HistoryPayload = Prisma.history_readingGetPayload<{
  select: typeof HISTORY_SELECT;
}>;
type HistoryStoryPayload = Prisma.storiesGetPayload<{
  select: typeof HISTORY_STORY_SELECT;
}>;
type HistoryChapterPayload = Prisma.chaptersGetPayload<{
  select: typeof HISTORY_CHAPTER_SELECT;
}>;

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService) {}

  // Danh sách truyện đã đọc của chính mình, đọc gần nhất trước
  async findAll(userId: number, paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;

    const [entries, total] = await Promise.all([
      this.prisma.history_reading.findMany({
        where: { user_id: userId },
        orderBy: { last_read_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: HISTORY_SELECT,
      }),
      this.prisma.history_reading.count({ where: { user_id: userId } }),
    ]);

    return {
      items: entries.map((entry) => this.toHistoryResponse(entry)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Chương đang đọc dở của một truyện (để nút "Đọc tiếp")
  async findOne(userId: number, storyIdOrSlug: string) {
    const story = await this.resolveStory(storyIdOrSlug);

    const entry = await this.prisma.history_reading.findUnique({
      where: { user_id_story_id: { user_id: userId, story_id: story.id } },
      select: HISTORY_SELECT,
    });

    if (!entry) {
      return {
        id: null,
        lastReadAt: null,
        story: this.toStorySummary(story),
        chapter: null,
      };
    }

    return this.toHistoryResponse(entry);
  }

  // Lưu chương đang đọc: mỗi user chỉ một dòng cho mỗi truyện (upsert)
  async save(userId: number, saveHistoryDto: SaveHistoryDto) {
    const story = await this.resolveStory(saveHistoryDto.storyId);
    const chapter = await this.resolveChapter(
      saveHistoryDto.chapterId,
      story.id,
    );

    const entry = await this.prisma.history_reading.upsert({
      where: { user_id_story_id: { user_id: userId, story_id: story.id } },
      create: {
        id: randomUUID(),
        user_id: userId,
        story_id: story.id,
        chapter_id: chapter.id,
        last_read_at: new Date(),
      },
      update: {
        chapter_id: chapter.id,
        last_read_at: new Date(),
      },
      select: HISTORY_SELECT,
    });

    return this.toHistoryResponse(entry);
  }

  private async resolveStory(storyIdOrSlug: string) {
    const story = await this.prisma.stories.findFirst({
      where: { OR: [{ id: storyIdOrSlug }, { slug: storyIdOrSlug }] },
      select: HISTORY_STORY_SELECT,
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    return story;
  }

  private async resolveChapter(chapterId: string, storyId: string) {
    const chapter = await this.prisma.chapters.findUnique({
      where: { id: chapterId },
      select: { ...HISTORY_CHAPTER_SELECT, story_id: true },
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    if (chapter.story_id !== storyId) {
      throw new BadRequestException('Chương không thuộc truyện này');
    }

    return chapter;
  }

  private toHistoryResponse(entry: HistoryPayload) {
    return {
      id: entry.id,
      lastReadAt: entry.last_read_at,
      story: this.toStorySummary(entry.stories),
      chapter: this.toChapterSummary(entry.chapters),
    };
  }

  private toStorySummary(story: HistoryStoryPayload) {
    return {
      id: story.id,
      slug: story.slug,
      title: story.title,
      cover: story.cover,
      author: story.author,
      type: story.story_type,
      status: story.status,
      totalChapters: story.total_chapters ?? 0,
    };
  }

  private toChapterSummary(chapter: HistoryChapterPayload) {
    return {
      id: chapter.id,
      number: chapter.number,
      title: chapter.title,
    };
  }
}
