import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { PrismaService } from '../prisma/prisma.service';
import { UploadsService } from '../uploads/uploads.service';
import { Prisma } from '../generated/prisma/client';
import { EpubWorkerService } from './epub/epub-worker.service';
import { buildChapterTxt, countWords, normalizeChapterContent } from './epub/text';
import type { ParsedEpubChapter, ParsedEpubMeta } from './epub/types';
import {
  ImportNovelTextDto,
  MAX_IMPORT_CHAPTERS,
} from './dto/import-novel-text.dto';
import { CommitEpubImportDto } from './dto/commit-epub-import.dto';

export const MAX_EPUB_SIZE = 40 * 1024 * 1024; // 40MB / file EPUB
// Mỗi chương bị cắt ở mức này để file EPUB lỗi không làm phình RAM worker
const MAX_CHAPTER_CHARS = 400_000;
// Kết quả xem trước giữ trong RAM 30 phút, tối đa 6 file
const PREVIEW_TTL_MS = 30 * 60 * 1000;
const MAX_CACHED_PREVIEWS = 6;
// Số request tải TXT lên R2 chạy song song
const TXT_UPLOAD_CONCURRENCY = 5;

export interface UploadedEpubFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

interface CachedEpubPreview {
  jobId: string;
  createdAt: number;
  fileName: string;
  fileSize: number;
  meta: ParsedEpubMeta;
  chapters: ParsedEpubChapter[];
}

interface ChapterDraft {
  title: string;
  content: string;
  // Số chương tuỳ chỉnh (dùng cho EPUB khi admin sửa số)
  number?: number;
}

interface PersistOptions {
  storyId: string;
  startNumber?: number;
  isHidden?: boolean;
}

@Injectable()
export class ImportsService {
  private readonly logger = new Logger(ImportsService.name);
  private readonly previews = new Map<string, CachedEpubPreview>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly uploads: UploadsService,
    private readonly epubWorker: EpubWorkerService,
  ) {}

  /* =========================================================
     PHƯƠNG THỨC 2: đọc EPUB → xem trước danh sách chương
     ========================================================= */

  // Đọc EPUB trong worker thread rồi trả về danh sách chương để admin xem trước
  async previewEpub(file: UploadedEpubFile | undefined) {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Thiếu file EPUB để đọc');
    }

    if (file.size > MAX_EPUB_SIZE) {
      throw new BadRequestException(
        `File EPUB vượt quá ${MAX_EPUB_SIZE / (1024 * 1024)}MB`,
      );
    }

    // Mọi EPUB đều là file ZIP (chữ ký "PK")
    if (!(file.buffer[0] === 0x50 && file.buffer[1] === 0x4b)) {
      throw new BadRequestException('File tải lên không phải EPUB hợp lệ (thiếu chữ ký ZIP)');
    }

    let parsed;

    try {
      parsed = await this.epubWorker.parse(file.buffer, {
        maxChapters: MAX_IMPORT_CHAPTERS,
        maxChapterChars: MAX_CHAPTER_CHARS,
      });
    } catch (error) {
      // Lỗi HTTP (timeout, worker chưa build…) giữ nguyên, lỗi đọc file → 400 kèm lý do
      if (error instanceof HttpException) throw error;

      throw new BadRequestException(
        error instanceof Error ? error.message : 'Đọc file EPUB thất bại',
      );
    }

    const jobId = randomUUID();
    const cached: CachedEpubPreview = {
      jobId,
      createdAt: Date.now(),
      fileName: file.originalname || 'truyen.epub',
      fileSize: file.size,
      meta: parsed.meta,
      chapters: parsed.chapters,
    };

    this.storePreview(cached);

    return {
      jobId,
      file: { name: cached.fileName, size: cached.fileSize },
      meta: parsed.meta,
      chapters: parsed.chapters.map((chapter, index) => ({
        index,
        title: chapter.title,
        words: countWords(chapter.content),
        chars: chapter.content.length,
        preview: chapter.content.slice(0, 180),
      })),
    };
  }

  // Tạo chương thật từ kết quả xem trước (admin đã chọn/bỏ chương, sửa tiêu đề)
  async commitEpub(jobId: string, dto: CommitEpubImportDto) {
    const cached = this.getPreview(jobId);
    const selections = dto.chapters;

    // Bỏ trống danh sách = nhập toàn bộ chương đã đọc
    const indexes = selections?.length
      ? selections.map((item) => item.index)
      : cached.chapters.map((_, index) => index);

    const uniqueIndexes = [...new Set(indexes)];
    const invalid = uniqueIndexes.filter(
      (index) => index < 0 || index >= cached.chapters.length,
    );

    if (invalid.length) {
      throw new BadRequestException(
        `Vị trí chương không hợp lệ: ${invalid.join(', ')}`,
      );
    }

    if (uniqueIndexes.length === 0) {
      throw new BadRequestException('Cần chọn ít nhất 1 chương để nhập');
    }

    if (uniqueIndexes.length > MAX_IMPORT_CHAPTERS) {
      throw new BadRequestException(
        `Mỗi lần chỉ nhập tối đa ${MAX_IMPORT_CHAPTERS} chương`,
      );
    }

    const titleByIndex = new Map<number, string>();
    const numberByIndex = new Map<number, number>();

    for (const item of selections ?? []) {
      if (item.title !== undefined) titleByIndex.set(item.index, item.title);
      if (item.number !== undefined) numberByIndex.set(item.index, item.number);
    }

    const drafts: ChapterDraft[] = uniqueIndexes
      .sort((a, b) => a - b)
      .map((index) => {
        const chapter = cached.chapters[index];
        const customTitle = titleByIndex.get(index)?.trim();

        return {
          title: customTitle || chapter.title,
          content: chapter.content,
          number: numberByIndex.get(index),
        };
      });

    const result = await this.persistChapters(drafts, {
      storyId: dto.storyId,
      startNumber: dto.startNumber,
      isHidden: dto.isHidden,
    });

    // Nhập xong thì bỏ bản xem trước để giải phóng bộ nhớ
    this.previews.delete(jobId);

    return {
      ...result,
      source: {
        kind: 'epub' as const,
        fileName: cached.fileName,
        fileSize: cached.fileSize,
      },
    };
  }

  // Huỷ bản xem trước (admin đổi file khác hoặc rời trang)
  discardPreview(jobId: string) {
    this.previews.delete(jobId);
    return { discarded: true };
  }

  /* =========================================================
     PHƯƠNG THỨC 1: nhập tay → chuẩn hoá → TXT → cloud
     ========================================================= */

  async importText(dto: ImportNovelTextDto) {
    const drafts: ChapterDraft[] = dto.chapters.map((chapter, index) => ({
      title: chapter.title?.trim() || `Chương ${index + 1}`,
      content: normalizeChapterContent(chapter.content),
    }));

    const result = await this.persistChapters(drafts, {
      storyId: dto.storyId,
      startNumber: dto.startNumber,
      isHidden: dto.isHidden,
    });

    return { ...result, source: { kind: 'text' as const } };
  }

  /* =========================================================
     DÙNG CHUNG: lưu chương + bản TXT lên cloud
     ========================================================= */

  private async persistChapters(drafts: ChapterDraft[], options: PersistOptions) {
    const story = await this.prisma.stories.findUnique({
      where: { id: options.storyId },
      select: { id: true, title: true, story_type: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    if (story.story_type !== 'Novel') {
      throw new BadRequestException(
        'Chỉ truyện chữ (Novel) mới nhập chương bằng văn bản hoặc EPUB',
      );
    }

    const prepared = drafts
      .map((draft, index) => ({
        title: (draft.title || `Chương ${index + 1}`).slice(0, 255),
        content: draft.content.trim(),
        number: draft.number,
      }))
      .filter((draft) => draft.content.length > 0);

    if (prepared.length === 0) {
      throw new BadRequestException('Không có chương nào có nội dung để nhập');
    }

    const startNumber = options.startNumber ?? (await this.getNextNumber(story.id));

    // Số chương: ưu tiên số admin nhập, còn lại đánh liên tiếp từ startNumber
    const numbers = prepared.map((draft, index) => draft.number ?? startNumber + index);
    const duplicated = numbers.filter((number, index) => numbers.indexOf(number) !== index);

    if (duplicated.length) {
      throw new BadRequestException(
        `Số chương bị trùng trong danh sách nhập: ${[...new Set(duplicated)].join(', ')}`,
      );
    }

    const existing = await this.prisma.chapters.findMany({
      where: { story_id: story.id, number: { in: numbers } },
      select: { number: true },
      orderBy: { number: 'asc' },
    });

    if (existing.length) {
      throw new ConflictException(
        `Chương ${existing.map((chapter) => chapter.number).join(', ')} đã tồn tại — hãy chọn số chương bắt đầu khác hoặc sửa ở danh sách chương`,
      );
    }

    // 1. Chuyển từng chương thành file TXT và tải lên Cloudflare R2
    const txt = await this.uploadChapterTxts(prepared);

    // 2. Ghi chương vào DB trong một transaction (không gửi thông báo từng chương
    //    để tránh spam người đã lưu truyện khi nhập hàng trăm chương)
    const now = new Date();
    // Không ghi nội dung vào database: mỗi chương chỉ giữ URL file TXT trên cloud
    const rows: Prisma.chaptersCreateManyInput[] = prepared.map((draft, index) => ({
      id: randomUUID(),
      story_id: story.id,
      number: numbers[index],
      title: draft.title,
      content_txt_url: txt[index],
      pages: [] as Prisma.InputJsonValue,
      is_hidden: options.isHidden ?? false,
      created_at: now,
      last_updated: now,
    }));

    let saved: { totalChapters: number; created: { id: string; number: number; title: string | null }[] };

    try {
      saved = await this.prisma.$transaction(async (tx) => {
        await tx.chapters.createMany({ data: rows });

        const totalChapters = await tx.chapters.count({
          where: { story_id: story.id },
        });

        await tx.stories.update({
          where: { id: story.id },
          data: { total_chapters: totalChapters, last_updated: now },
        });

        const created = await tx.chapters.findMany({
          where: { story_id: story.id, number: { in: numbers } },
          select: { id: true, number: true, title: true },
          orderBy: { number: 'asc' },
        });

        return { totalChapters, created };
      });
    } catch (error) {
      // Ghi DB lỗi thì dọn luôn các file TXT vừa đẩy lên cloud
      await this.discardChapterTxts(txt);
      throw error;
    }

    const wordCount = prepared.reduce(
      (total, draft) => total + countWords(draft.content),
      0,
    );

    return {
      storyId: story.id,
      created: saved.created.length,
      totalChapters: saved.totalChapters,
      startNumber: Math.min(...numbers),
      endNumber: Math.max(...numbers),
      wordCount,
      txtUploaded: txt.length,
      warnings: [] as string[],
      chapters: saved.created,
    };
  }

  /**
   * Tải TXT lên cloud theo lô song song có giới hạn. Nội dung chương không lưu
   * vào database nên chỉ cần một file lỗi là huỷ cả lô (đã tải lên thì dọn lại).
   */
  private async uploadChapterTxts(
    chapters: { title: string; content: string }[],
  ): Promise<string[]> {
    const urls: string[] = [];

    for (let start = 0; start < chapters.length; start += TXT_UPLOAD_CONCURRENCY) {
      const batch = chapters.slice(start, start + TXT_UPLOAD_CONCURRENCY);
      const settled = await Promise.allSettled(
        batch.map((chapter) =>
          this.uploads.uploadChapterTxt(
            buildChapterTxt(chapter.title, chapter.content),
          ),
        ),
      );

      const failed = settled.find((result) => result.status === 'rejected');

      if (failed) {
        const done = settled.flatMap((result) =>
          result.status === 'fulfilled' ? [result.value.url] : [],
        );

        await this.discardChapterTxts([...urls, ...done]);
        throw failed.reason;
      }

      urls.push(
        ...settled.map(
          (result) => (result as PromiseFulfilledResult<{ url: string }>).value.url,
        ),
      );
    }

    return urls;
  }

  // Dọn file TXT đã tải lên khi lô nhập bị huỷ giữa đường
  private async discardChapterTxts(urls: string[]) {
    if (!urls.length) return;

    await Promise.allSettled(
      urls.map((url) => this.uploads.deleteImageByUrl(url)),
    );
  }

  private async getNextNumber(storyId: string) {
    const lastChapter = await this.prisma.chapters.findFirst({
      where: { story_id: storyId },
      orderBy: { number: 'desc' },
      select: { number: true },
    });

    return (lastChapter?.number ?? 0) + 1;
  }

  /* ===== Cache bản xem trước EPUB (giữ nội dung trong RAM) ===== */

  private storePreview(preview: CachedEpubPreview) {
    const now = Date.now();

    for (const [jobId, item] of this.previews) {
      if (now - item.createdAt > PREVIEW_TTL_MS) {
        this.previews.delete(jobId);
      }
    }

    while (this.previews.size >= MAX_CACHED_PREVIEWS) {
      const oldest = [...this.previews.values()].sort(
        (a, b) => a.createdAt - b.createdAt,
      )[0];

      if (!oldest) break;
      this.previews.delete(oldest.jobId);
    }

    this.previews.set(preview.jobId, preview);
  }

  private getPreview(jobId: string): CachedEpubPreview {
    const preview = this.previews.get(jobId);

    if (!preview || Date.now() - preview.createdAt > PREVIEW_TTL_MS) {
      this.previews.delete(jobId);
      throw new NotFoundException(
        'Bản xem trước EPUB đã hết hạn — hãy tải lại file để xem trước',
      );
    }

    return preview;
  }
}
