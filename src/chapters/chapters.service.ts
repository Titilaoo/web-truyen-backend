import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { StoriesService } from '../stories/stories.service';
import { UploadsService } from '../uploads/uploads.service';
import {
  buildChapterTxt,
  stripChapterTxtHeading,
} from '../common/utils/chapter-text';
import { Prisma } from '../generated/prisma/client';
import { CreateChapterDto } from './dto/create-chapter.dto';
import { UpdateChapterDto } from './dto/update-chapter.dto';
import { QueryChaptersDto } from './dto/query-chapters.dto';
import { PaginationDto } from '../common/types/pagination.dto';

// Danh sách chương không kèm content/pages để nhẹ response
const CHAPTER_SELECT = {
  id: true,
  story_id: true,
  number: true,
  title: true,
  created_at: true,
  last_updated: true,
  is_hidden: true,
} as const;

const RECENT_CHAPTER_SELECT = {
  ...CHAPTER_SELECT,
  stories: {
    select: { id: true, slug: true, title: true },
  },
} as const;

// Truyện chữ: nội dung nằm trong file TXT trên cloud, DB chỉ giữ content_txt_url
const CHAPTER_DETAIL_SELECT = {
  ...CHAPTER_SELECT,
  content_txt_url: true,
  pages: true,
  stories: {
    select: {
      id: true,
      slug: true,
      title: true,
      story_type: true,
      total_views: true,
    },
  },
} as const;

type ChapterPayload = Prisma.chaptersGetPayload<{
  select: typeof CHAPTER_SELECT;
}>;
type RecentChapterPayload = Prisma.chaptersGetPayload<{
  select: typeof RECENT_CHAPTER_SELECT;
}>;
type ChapterDetailPayload = Prisma.chaptersGetPayload<{
  select: typeof CHAPTER_DETAIL_SELECT;
}>;

@Injectable()
export class ChaptersService {
  private readonly logger = new Logger(ChaptersService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly storiesService: StoriesService,
    private readonly notifications: NotificationsService,
    private readonly uploads: UploadsService,
  ) {}

  // Danh sách chương của một truyện (công khai, có phân trang)
  async findAllByStory(storyId: string, query: QueryChaptersDto) {
    await this.ensureStoryExists(storyId);

    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    // Danh sách công khai không trả về chương đang ẩn; admin có thể yêu cầu lấy hết
    const where = {
      story_id: storyId,
      ...(query.includeHidden ? {} : { is_hidden: false }),
    };

    const [chapters, total] = await Promise.all([
      this.prisma.chapters.findMany({
        where,
        orderBy: { number: query.order === 'desc' ? 'desc' : 'asc' },
        skip: (page - 1) * limit,
        take: limit,
        select: CHAPTER_SELECT,
      }),
      this.prisma.chapters.count({ where }),
    ]);

    return {
      items: chapters.map((chapter) => this.toChapterResponse(chapter)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Các chương vừa đăng hoặc vừa cập nhật, dùng cho dashboard admin
  async findRecent(paginationDto: PaginationDto) {
    const limit = paginationDto.limit ?? 5;
    const chapters = await this.prisma.chapters.findMany({
      orderBy: [{ last_updated: 'desc' }, { created_at: 'desc' }],
      take: limit,
      select: RECENT_CHAPTER_SELECT,
    });

    return chapters.map((chapter) => this.toRecentChapterResponse(chapter));
  }

  // Chi tiết chương kèm nội dung (novel) hoặc danh sách trang (comic)
  // Mỗi lần xem chương sẽ tự tăng total_views của truyện
  async findOne(id: string) {
    const chapter = await this.prisma.chapters.findUnique({
      where: { id },
      select: CHAPTER_DETAIL_SELECT,
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    return this.buildChapterDetail(chapter);
  }

  // URL đọc chương dạng /chapter/<slug truyện>/chapter-<số chương>:
  // số chương chỉ là duy nhất trong một truyện nên cần cả slug truyện
  async findByStorySlugAndNumber(slug: string, rawNumber: string) {
    const number = Number(rawNumber);

    if (!Number.isInteger(number) || number < 1) {
      throw new BadRequestException('Số chương không hợp lệ');
    }

    const chapter = await this.prisma.chapters.findFirst({
      where: { number, stories: { slug } },
      select: CHAPTER_DETAIL_SELECT,
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    return this.buildChapterDetail(chapter);
  }

  private async buildChapterDetail(chapter: ChapterDetailPayload) {
    const [content, totalViews] = await Promise.all([
      this.readChapterContent(chapter),
      this.storiesService.incrementViewsById(chapter.stories.id),
    ]);

    return this.toChapterDetailResponse(chapter, content, totalViews);
  }

  // Nội dung chương chữ được tải từ file TXT trên cloud (có cache ở UploadsService)
  private async readChapterContent(
    chapter: Pick<ChapterDetailPayload, 'content_txt_url' | 'title'>,
  ) {
    if (!chapter.content_txt_url) {
      return '';
    }

    const text = await this.uploads.fetchChapterTxt(chapter.content_txt_url);

    return stripChapterTxtHeading(text, chapter.title);
  }

  // Admin thêm chương cho truyện
  async create(storyId: string, createChapterDto: CreateChapterDto) {
    const story = await this.prisma.stories.findUnique({
      where: { id: storyId },
      select: { id: true, title: true, story_type: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    const pages = createChapterDto.pages ?? [];
    const content = createChapterDto.content?.trim() ?? '';

    // Novel dùng content, Comic dùng pages (cột JSON trong bảng chapters)
    if (story.story_type === 'Comic' && pages.length === 0) {
      throw new BadRequestException(
        'Truyện tranh cần danh sách trang (pages)',
      );
    }

    if (story.story_type === 'Novel' && !content) {
      throw new BadRequestException('Truyện chữ cần nội dung (content)');
    }

    const number =
      createChapterDto.number ?? (await this.getNextNumber(storyId));

    await this.assertNumberAvailable(storyId, number);

    // Truyện chữ: đẩy nội dung lên cloud trước, DB chỉ lưu URL của file TXT
    const contentTxtUrl =
      story.story_type === 'Novel'
        ? (
            await this.uploads.uploadChapterTxt(
              buildChapterTxt(createChapterDto.title ?? '', content),
            )
          ).url
        : null;

    let chapter: ChapterDetailPayload;

    try {
      chapter = await this.prisma.$transaction(async (tx) => {
        const created = await tx.chapters.create({
          data: {
            id: randomUUID(),
            story_id: storyId,
            number,
            title: createChapterDto.title,
            content_txt_url: contentTxtUrl,
            pages,
            is_hidden: createChapterDto.isHidden ?? false,
            created_at: new Date(),
            last_updated: new Date(),
          },
          select: CHAPTER_DETAIL_SELECT,
        });

        await this.syncStoryStats(tx, storyId, { touchUpdatedAt: true });

        // Thông báo cho người đã lưu truyện, tạo cùng transaction với chương
        const bookmarks = await tx.bookmarks.findMany({
          where: { story_id: storyId },
          select: { user_id: true },
        });

        await this.notifications.createForUsers(
          {
            userIds: bookmarks.map((bookmark) => bookmark.user_id),
            type: 'new_chapter',
            title: `${story.title} có chương mới`,
            message: `Chương ${created.number}${
              created.title ? `: ${created.title}` : ''
            } đã được đăng`,
            relatedId: created.id,
            storyId,
            chapterId: created.id,
          },
          tx,
        );

        return created;
      });
    } catch (error) {
      // Ghi DB lỗi thì file TXT vừa đẩy lên cloud thành rác → dọn luôn
      if (contentTxtUrl) {
        await Promise.allSettled([
          this.uploads.deleteImageByUrl(contentTxtUrl),
        ]);
      }

      throw error;
    }

    return this.toChapterDetailResponse(chapter, content);
  }

  // Admin cập nhật chương
  async update(id: string, updateChapterDto: UpdateChapterDto) {
    const chapter = await this.prisma.chapters.findUnique({
      where: { id },
      select: {
        id: true,
        story_id: true,
        title: true,
        content_txt_url: true,
        stories: { select: { story_type: true } },
      },
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    const data: Prisma.chaptersUpdateInput = { last_updated: new Date() };

    if (updateChapterDto.number !== undefined) {
      await this.assertNumberAvailable(
        chapter.story_id,
        updateChapterDto.number,
        id,
      );
      data.number = updateChapterDto.number;
    }

    if (updateChapterDto.title !== undefined) {
      data.title = updateChapterDto.title;
    }

    if (updateChapterDto.isHidden !== undefined) {
      data.is_hidden = updateChapterDto.isHidden;
    }

    // Nội dung mới → đẩy lên cloud thành file TXT mới; DB chỉ đổi URL
    let uploadedTxtUrl: string | null = null;
    let nextContent = '';

    if (updateChapterDto.content !== undefined) {
      const content = updateChapterDto.content.trim();

      if (chapter.stories.story_type === 'Novel' && !content) {
        throw new BadRequestException('Truyện chữ cần nội dung (content)');
      }

      nextContent = content;

      if (chapter.stories.story_type === 'Novel') {
        const file = await this.uploads.uploadChapterTxt(
          buildChapterTxt(
            updateChapterDto.title ?? chapter.title ?? '',
            content,
          ),
        );

        uploadedTxtUrl = file.url;
        data.content_txt_url = file.url;
      }
    }

    if (updateChapterDto.pages !== undefined) {
      if (
        chapter.stories.story_type === 'Comic' &&
        updateChapterDto.pages.length === 0
      ) {
        throw new BadRequestException(
          'Truyện tranh cần danh sách trang (pages)',
        );
      }

      data.pages = updateChapterDto.pages;
    }

    let updated: ChapterDetailPayload;

    try {
      updated = await this.prisma.chapters.update({
        where: { id },
        data,
        select: CHAPTER_DETAIL_SELECT,
      });
    } catch (error) {
      if (uploadedTxtUrl) {
        await Promise.allSettled([
          this.uploads.deleteImageByUrl(uploadedTxtUrl),
        ]);
      }

      throw error;
    }

    // Lưu xong mới xoá bản TXT cũ trên cloud (lỗi dọn dẹp không chặn cập nhật)
    if (uploadedTxtUrl && chapter.content_txt_url && chapter.content_txt_url !== uploadedTxtUrl) {
      this.uploads.forgetChapterTxt(chapter.content_txt_url);

      await this.uploads
        .deleteImageByUrl(chapter.content_txt_url)
        .catch((error: Error) =>
          this.logger.warn(
            `Không xoá được TXT cũ của chương ${id}: ${error.message}`,
          ),
        );
    }

    return this.toChapterDetailResponse(updated, nextContent);
  }

  // Admin xóa chương
  async delete(id: string) {
    const chapter = await this.prisma.chapters.findUnique({
      where: { id },
      select: { ...CHAPTER_SELECT, pages: true, content_txt_url: true },
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.chapters.delete({ where: { id } });
      await this.syncStoryStats(tx, chapter.story_id);
    });

    // DB đã xoá xong thì dọn ảnh trang + bản TXT của chương trên R2
    // (lỗi từng file không chặn việc xoá chương)
    const files = [
      ...(chapter.content_txt_url ? [chapter.content_txt_url] : []),
      ...this.toPages(chapter.pages),
    ];

    if (files.length) {
      await Promise.allSettled(
        files.map((url) => this.uploads.deleteImageByUrl(url)),
      );
    }

    return this.toChapterResponse(chapter);
  }

  private async ensureStoryExists(storyId: string) {
    const story = await this.prisma.stories.findUnique({
      where: { id: storyId },
      select: { id: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }
  }

  private async getNextNumber(storyId: string) {
    const lastChapter = await this.prisma.chapters.findFirst({
      where: { story_id: storyId },
      orderBy: { number: 'desc' },
      select: { number: true },
    });

    return (lastChapter?.number ?? 0) + 1;
  }

  private async assertNumberAvailable(
    storyId: string,
    number: number,
    excludeId?: string,
  ) {
    const existing = await this.prisma.chapters.findFirst({
      where: {
        story_id: storyId,
        number,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException(`Chương ${number} đã tồn tại`);
    }
  }

  // Đồng bộ số chương; chỉ đăng chương mới mới cập nhật last_updated của truyện
  private async syncStoryStats(
    tx: Prisma.TransactionClient,
    storyId: string,
    options: { touchUpdatedAt?: boolean } = {},
  ) {
    const totalChapters = await tx.chapters.count({
      where: { story_id: storyId },
    });

    await tx.stories.update({
      where: { id: storyId },
      data: {
        total_chapters: totalChapters,
        ...(options.touchUpdatedAt ? { last_updated: new Date() } : {}),
      },
    });
  }

  private toRecentChapterResponse(chapter: RecentChapterPayload) {
    return {
      ...this.toChapterResponse(chapter),
      story: chapter.stories,
    };
  }

  private toChapterResponse(chapter: ChapterPayload) {
    return {
      id: chapter.id,
      storyId: chapter.story_id,
      number: chapter.number,
      title: chapter.title,
      createdAt: chapter.created_at,
      lastUpdated: chapter.last_updated,
      isHidden: chapter.is_hidden,
    };
  }

  private toChapterDetailResponse(
    chapter: ChapterDetailPayload,
    // Nội dung lấy từ file TXT trên cloud, không phải từ database
    content: string,
    totalViews?: number,
  ) {
    return {
      ...this.toChapterResponse(chapter),
      content,
      contentTxtUrl: chapter.content_txt_url,
      pages: this.toPages(chapter.pages),
      story: {
        id: chapter.stories.id,
        slug: chapter.stories.slug,
        title: chapter.stories.title,
        type: chapter.stories.story_type,
        totalViews: totalViews ?? Number(chapter.stories.total_views ?? 0),
      },
    };
  }

  // Cột pages là JSON: chỉ lấy các phần tử dạng chuỗi
  private toPages(value: Prisma.JsonValue): string[] {
    return Array.isArray(value)
      ? value.filter((page): page is string => typeof page === 'string')
      : [];
  }
}
