import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { PaginationDto } from '../common/types/pagination.dto';

const RATING_SELECT = {
  id: true,
  score: true,
  created_at: true,
  last_updated: true,
  users: { select: { idUser: true, userName: true, avatar: true } },
} as const;

type RatingPayload = Prisma.ratingsGetPayload<{ select: typeof RATING_SELECT }>;

@Injectable()
export class RatingsService {
  constructor(private readonly prisma: PrismaService) {}

  // Danh sách đánh giá của một truyện (công khai, mới nhất trước)
  async findAllByStory(storyIdOrSlug: string, paginationDto: PaginationDto) {
    const story = await this.resolveStory(storyIdOrSlug);

    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;

    const [ratings, total] = await Promise.all([
      this.prisma.ratings.findMany({
        where: { story_id: story.id },
        orderBy: { last_updated: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: RATING_SELECT,
      }),
      this.prisma.ratings.count({ where: { story_id: story.id } }),
    ]);

    return {
      items: ratings.map((rating) => this.toRatingResponse(rating)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Điểm của chính mình cho truyện này
  async findMine(userId: number, storyIdOrSlug: string) {
    const story = await this.resolveStory(storyIdOrSlug);

    const rating = await this.prisma.ratings.findUnique({
      where: { user_id_story_id: { user_id: userId, story_id: story.id } },
      select: RATING_SELECT,
    });

    return rating ? this.toRatingResponse(rating) : { score: null };
  }

  // Chấm điểm: mỗi user chỉ một điểm cho mỗi truyện nên đây là upsert
  async rate(userId: number, storyIdOrSlug: string, score: number) {
    const story = await this.resolveStory(storyIdOrSlug);

    const result = await this.prisma.$transaction(async (tx) => {
      const existing = await tx.ratings.findUnique({
        where: { user_id_story_id: { user_id: userId, story_id: story.id } },
        select: { id: true },
      });

      const rating = existing
        ? await tx.ratings.update({
            where: { id: existing.id },
            data: { score, last_updated: new Date() },
            select: RATING_SELECT,
          })
        : await tx.ratings.create({
            data: {
              id: randomUUID(),
              user_id: userId,
              story_id: story.id,
              score,
              created_at: new Date(),
              last_updated: new Date(),
            },
            select: RATING_SELECT,
          });

      const stats = await this.syncStoryRating(tx, story.id);

      return { rating, created: !existing, stats };
    });

    return {
      ...this.toRatingResponse(result.rating),
      created: result.created,
      ...result.stats,
    };
  }

  // Bỏ đánh giá của mình (idempotent: chưa đánh giá thì deleted = false)
  async remove(userId: number, storyIdOrSlug: string) {
    const story = await this.resolveStory(storyIdOrSlug);

    const rating = await this.prisma.ratings.findUnique({
      where: { user_id_story_id: { user_id: userId, story_id: story.id } },
      select: { id: true },
    });

    if (!rating) {
      const storyStats = await this.prisma.stories.findUnique({
        where: { id: story.id },
        select: {
          rating_average: true,
          _count: { select: { ratings: true } },
        },
      });

      return {
        deleted: false,
        ratingAverage: Number(storyStats?.rating_average ?? 0),
        ratingCount: storyStats?._count.ratings ?? 0,
      };
    }

    const stats = await this.prisma.$transaction(async (tx) => {
      await tx.ratings.delete({ where: { id: rating.id } });

      return this.syncStoryRating(tx, story.id);
    });

    return { deleted: true, ...stats };
  }

  private async resolveStory(storyIdOrSlug: string) {
    const story = await this.prisma.stories.findFirst({
      where: { OR: [{ id: storyIdOrSlug }, { slug: storyIdOrSlug }] },
      select: { id: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    return story;
  }

  // Tính lại điểm trung bình và ghi vào stories (rating_average + cột rating trùng nghĩa)
  private async syncStoryRating(
    tx: Prisma.TransactionClient,
    storyId: string,
  ) {
    const aggregate = await tx.ratings.aggregate({
      where: { story_id: storyId },
      _avg: { score: true },
      _count: { _all: true },
    });

    const ratingAverage = Number((aggregate._avg.score ?? 0).toFixed(2));

    await tx.stories.update({
      where: { id: storyId },
      data: { rating_average: ratingAverage, rating: ratingAverage },
    });

    return { ratingAverage, ratingCount: aggregate._count._all };
  }

  private toRatingResponse(rating: RatingPayload) {
    return {
      id: rating.id,
      score: rating.score,
      createdAt: rating.created_at,
      lastUpdated: rating.last_updated,
      user: {
        idUser: rating.users.idUser,
        userName: rating.users.userName,
        avatar: rating.users.avatar,
      },
    };
  }
}
