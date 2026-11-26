import { StoriesService } from './stories.service';
import type { PrismaService } from '../prisma/prisma.service';
import type { UploadsService } from '../uploads/uploads.service';

const storyRow = {
  id: 'story-1',
  slug: 'truyen-1',
  title: 'Truyện 1',
  alternative_title: null,
  summary: null,
  cover: null,
  author: null,
  status: 'Ongoing',
  story_type: 'Comic',
  rating: null,
  rating_average: null,
  total_views: BigInt(0),
  bookmark_count: 0,
  total_chapters: 0,
  created_at: new Date(),
  last_updated: new Date(),
  is_published: true,
  story_genres: [],
  _count: { ratings: 0 },
};

type ChapterFiles = {
  pages: unknown;
  content_txt_url: string | null;
};

function setup(chapters: ChapterFiles[]) {
  const prisma = {
    chapters: {
      findMany: jest.fn().mockResolvedValue(chapters),
    },
    stories: {
      findUnique: jest.fn().mockResolvedValue({ id: storyRow.id }),
      delete: jest.fn().mockResolvedValue(storyRow),
    },
  };
  const uploads = {
    deleteImageByUrl: jest.fn().mockResolvedValue({ deleted: true }),
  };
  const service = new StoriesService(
    prisma as unknown as PrismaService,
    uploads as unknown as UploadsService,
  );

  return { service, prisma, uploads };
}

describe('StoriesService.findOneBySlug — mục lục theo trang', () => {
  it('chỉ lấy một trang chương và trả kèm chaptersMeta', async () => {
    const pageChapter = {
      id: 'chapter-1',
      number: 1,
      title: 'Mở đầu',
      created_at: new Date('2026-01-01'),
      is_hidden: false,
    };
    const latestChapter = {
      id: 'chapter-500',
      number: 500,
      title: 'Mới nhất',
      created_at: new Date('2026-02-01'),
    };
    const prisma = {
      stories: { findUnique: jest.fn().mockResolvedValue(storyRow) },
      chapters: {
        findMany: jest
          .fn()
          .mockResolvedValueOnce([pageChapter])
          .mockResolvedValueOnce([latestChapter]),
        count: jest.fn().mockResolvedValue(500),
      },
    };
    const service = new StoriesService(
      prisma as unknown as PrismaService,
      { deleteImageByUrl: jest.fn() } as unknown as UploadsService,
    );

    const result = await service.findOneBySlug(storyRow.slug, {
      chaptersPage: 3,
      chaptersLimit: 50,
    });

    expect(result.chapters).toHaveLength(1);
    expect(result.chaptersMeta).toEqual({
      page: 3,
      limit: 50,
      total: 500,
      totalPages: 10,
    });
    // Chương mới nhất lấy riêng, không phụ thuộc trang mục lục đang xem
    expect(result.latestChapters[0].number).toBe(500);
    expect(prisma.chapters.findMany.mock.calls[0][0]).toMatchObject({
      where: { story_id: storyRow.id, is_hidden: false },
      skip: 100,
      take: 50,
      orderBy: { number: 'asc' },
    });
  });

  it('admin lấy được cả chương ẩn và đổi thứ tự trang', async () => {
    const prisma = {
      stories: { findUnique: jest.fn().mockResolvedValue(storyRow) },
      chapters: {
        findMany: jest.fn().mockResolvedValue([]),
        count: jest.fn().mockResolvedValue(0),
      },
    };
    const service = new StoriesService(
      prisma as unknown as PrismaService,
      { deleteImageByUrl: jest.fn() } as unknown as UploadsService,
    );

    await service.findOneBySlug(storyRow.slug, {
      includeHidden: true,
      chaptersOrder: 'desc',
    });

    expect(prisma.chapters.findMany.mock.calls[0][0]).toMatchObject({
      where: { story_id: storyRow.id },
      orderBy: { number: 'desc' },
    });
    expect(prisma.chapters.findMany.mock.calls[0][0].where).not.toHaveProperty(
      'is_hidden',
    );
  });
});

describe('StoriesService.delete — dọn dữ liệu chương trên R2', () => {
  it('xoá ảnh trang và file TXT của mọi chương trước khi cascade xoá DB', async () => {
    const { service, prisma, uploads } = setup([
      {
        pages: [
          'https://cdn.example.com/pages/2026/01/page-1.jpg',
          'https://cdn.example.com/pages/2026/01/page-2.png',
        ],
        content_txt_url: 'https://cdn.example.com/chapters/2026/01/chuong-1.txt',
      },
      {
        pages: ['https://cdn.example.com/pages/2026/01/page-3.webp'],
        content_txt_url: null,
      },
    ]);

    const result = await service.delete(storyRow.id);

    expect(result.id).toBe(storyRow.id);
    // 3 ảnh trang + 1 TXT, gồm cả chương không có TXT
    expect(uploads.deleteImageByUrl).toHaveBeenCalledTimes(4);
    expect(uploads.deleteImageByUrl).toHaveBeenCalledWith(
      'https://cdn.example.com/pages/2026/01/page-1.jpg',
    );
    expect(uploads.deleteImageByUrl).toHaveBeenCalledWith(
      'https://cdn.example.com/pages/2026/01/page-2.png',
    );
    expect(uploads.deleteImageByUrl).toHaveBeenCalledWith(
      'https://cdn.example.com/pages/2026/01/page-3.webp',
    );
    expect(uploads.deleteImageByUrl).toHaveBeenCalledWith(
      'https://cdn.example.com/chapters/2026/01/chuong-1.txt',
    );

    // Phải đọc URL chương trước khi xoá truyện, nếu không cascade sẽ làm mất dữ liệu
    expect(
      prisma.chapters.findMany.mock.invocationCallOrder[0],
    ).toBeLessThan(prisma.stories.delete.mock.invocationCallOrder[0]);
  });

  it('vẫn xoá xong truyện khi R2 trả lỗi cho một file', async () => {
    const { service, uploads } = setup([
      {
        pages: ['https://cdn.example.com/pages/2026/01/page-1.jpg'],
        content_txt_url: 'https://cdn.example.com/chapters/2026/01/chuong-1.txt',
      },
    ]);

    uploads.deleteImageByUrl.mockImplementation((url: string) =>
      url.endsWith('.txt')
        ? Promise.reject(new Error('R2 tạm lỗi'))
        : Promise.resolve({ deleted: true }),
    );

    await expect(service.delete(storyRow.id)).resolves.toMatchObject({
      id: storyRow.id,
    });

    // File lỗi không chặn file còn lại được gọi xoá
    expect(uploads.deleteImageByUrl).toHaveBeenCalledTimes(2);
  });

  it('không gọi R2 khi chương không có file nào', async () => {
    const { service, uploads } = setup([
      { pages: [], content_txt_url: null },
      // Giá trị lạ trong cột JSON bị bỏ qua, không gửi lên R2
      { pages: [null, 123], content_txt_url: null },
    ]);

    await expect(service.delete(storyRow.id)).resolves.toBeDefined();
    expect(uploads.deleteImageByUrl).not.toHaveBeenCalled();
  });
});
