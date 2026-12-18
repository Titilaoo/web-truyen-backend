import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { NotificationsService } from '../notifications/notifications.service';
import { PaginationDto } from '../common/types/pagination.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';
import { QueryAdminCommentsDto } from './dto/query-admin-comments.dto';

const COMMENT_USER_SELECT = {
  idUser: true,
  userName: true,
  avatar: true,
} as const;

const COMMENT_REPLY_SELECT = {
  id: true,
  content: true,
  parent_id: true,
  chapter_id: true,
  position: true,
  position_x: true,
  created_at: true,
  users: { select: COMMENT_USER_SELECT },
} as const;

const COMMENT_SELECT = {
  id: true,
  content: true,
  parent_id: true,
  chapter_id: true,
  position: true,
  position_x: true,
  created_at: true,
  users: { select: COMMENT_USER_SELECT },
  replies: {
    orderBy: { created_at: 'asc' },
    select: COMMENT_REPLY_SELECT,
  },
} as const;

// Bình luận kèm truyện/chương để hiển thị ở profile và trang quản trị
const COMMENT_WITH_CONTEXT_SELECT = {
  ...COMMENT_REPLY_SELECT,
  stories: {
    select: { id: true, slug: true, title: true, cover: true },
  },
  chapters: {
    select: { id: true, number: true, title: true },
  },
  _count: { select: { replies: true } },
} as const;

type CommentPayload = Prisma.commentsGetPayload<{
  select: typeof COMMENT_SELECT;
}>;
type CommentReplyPayload = Prisma.commentsGetPayload<{
  select: typeof COMMENT_REPLY_SELECT;
}>;
type CommentWithContextPayload = Prisma.commentsGetPayload<{
  select: typeof COMMENT_WITH_CONTEXT_SELECT;
}>;

type CurrentUserPayload = {
  idUser: number;
  role: string;
};

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  // Bình luận gốc (kèm câu trả lời), mới nhất trước.
  // ?chapterId=... → bình luận của chương, bỏ trống → bình luận chung của truyện
  async findAllByStory(
    storyIdOrSlug: string,
    queryDto: QueryCommentsDto,
  ) {
    const story = await this.resolveStory(storyIdOrSlug);
    const chapter = queryDto.chapterId
      ? await this.resolveChapter(queryDto.chapterId, story.id)
      : null;
    const page = queryDto.page ?? 1;
    const limit = queryDto.limit ?? 10;

    const where: Prisma.commentsWhereInput = {
      story_id: story.id,
      parent_id: null,
      chapter_id: chapter ? chapter.id : null,
    };

    const [comments, total] = await Promise.all([
      this.prisma.comments.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: COMMENT_SELECT,
      }),
      this.prisma.comments.count({ where }),
    ]);

    return {
      items: comments.map((comment) => ({
        ...this.toCommentResponse(comment),
        replies: comment.replies.map((reply) =>
          this.toReplyResponse(reply),
        ),
        replyCount: comment.replies.length,
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Admin xem toàn bộ bình luận trong hệ thống
  async findAllForAdmin(queryDto: QueryAdminCommentsDto) {
    const page = queryDto.page ?? 1;
    const limit = queryDto.limit ?? 10;
    const where = this.buildAdminCommentWhere(queryDto);

    const [comments, total] = await Promise.all([
      this.prisma.comments.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: COMMENT_WITH_CONTEXT_SELECT,
      }),
      this.prisma.comments.count({ where }),
    ]);

    return {
      items: comments.map((comment) =>
        this.toCommentWithContextResponse(comment),
      ),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Người dùng xem lại bình luận của chính mình
  async findAllByUser(userId: number, paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const where: Prisma.commentsWhereInput = { user_id: userId };

    const [comments, total] = await Promise.all([
      this.prisma.comments.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: COMMENT_WITH_CONTEXT_SELECT,
      }),
      this.prisma.comments.count({ where }),
    ]);

    return {
      items: comments.map((comment) =>
        this.toCommentWithContextResponse(comment),
      ),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Đăng bình luận hoặc trả lời (cần đăng nhập)
  async create(
    user: CurrentUserPayload,
    storyIdOrSlug: string,
    createCommentDto: CreateCommentDto,
  ) {
    const story = await this.resolveStory(storyIdOrSlug);
    const content = createCommentDto.content.trim();

    if (!content) {
      throw new BadRequestException('Nội dung bình luận không được để trống');
    }

    let chapterId = createCommentDto.chapterId ?? null;
    let notifyUserId: number | null = null;

    if (chapterId) {
      chapterId = (await this.resolveChapter(chapterId, story.id)).id;
    }

    // Bình luận trực tiếp trên trang truyện (có vị trí ngang): tối đa 5 lần / user / chương
    if (
      !createCommentDto.parentId &&
      chapterId &&
      createCommentDto.positionX !== undefined
    ) {
      const inlineCount = await this.prisma.comments.count({
        where: {
          user_id: user.idUser,
          chapter_id: chapterId,
          parent_id: null,
          position_x: { not: null },
        },
      });

      if (inlineCount >= 5) {
        throw new ForbiddenException(
          'Bạn chỉ được bình luận trực tiếp tối đa 5 lần mỗi chương',
        );
      }
    }

    if (createCommentDto.parentId) {
      const parent = await this.prisma.comments.findUnique({
        where: { id: createCommentDto.parentId },
        select: {
          id: true,
          user_id: true,
          story_id: true,
          chapter_id: true,
          parent_id: true,
        },
      });

      if (!parent) {
        throw new NotFoundException('Không tìm thấy bình luận gốc');
      }

      if (parent.story_id !== story.id) {
        throw new BadRequestException('Bình luận không thuộc truyện này');
      }

      if (parent.parent_id) {
        throw new BadRequestException(
          'Chỉ có thể trả lời bình luận gốc, không trả lời câu trả lời',
        );
      }

      // Câu trả lời nằm cùng phạm vi với bình luận gốc
      if (chapterId && parent.chapter_id !== chapterId) {
        throw new BadRequestException(
          'Câu trả lời phải cùng chương với bình luận gốc',
        );
      }

      chapterId = parent.chapter_id;
      notifyUserId = parent.user_id;
    }

    const created = await this.prisma.comments.create({
      data: {
        id: randomUUID(),
        user_id: user.idUser,
        story_id: story.id,
        chapter_id: chapterId,
        parent_id: createCommentDto.parentId ?? null,
        content,
        position: createCommentDto.position ?? null,
        position_x: createCommentDto.positionX ?? null,
      },
      select: COMMENT_SELECT,
    });

    // Báo cho người đã viết bình luận gốc khi có người trả lời
    if (notifyUserId !== null && notifyUserId !== user.idUser) {
      const actor = await this.prisma.users.findUnique({
        where: { idUser: user.idUser },
        select: { userName: true },
      });

      await this.notifications.createForUsers({
        userIds: [notifyUserId],
        type: 'comment_reply',
        title: `${actor?.userName ?? 'Ai đó'} đã trả lời bình luận của bạn`,
        message: created.content.slice(0, 160),
        sourceUserId: user.idUser,
        relatedId: created.id,
        storyId: story.id,
        chapterId: created.chapter_id ?? undefined,
        commentId: created.id,
      });
    }

    return {
      ...this.toCommentResponse(created),
      replies: [],
      replyCount: 0,
    };
  }

  // Sửa bình luận của chính mình
  async update(
    user: CurrentUserPayload,
    id: string,
    updateCommentDto: UpdateCommentDto,
  ) {
    const comment = await this.findCommentOrFail(id);
    const content = updateCommentDto.content.trim();

    if (!content) {
      throw new BadRequestException('Nội dung bình luận không được để trống');
    }

    if (comment.user_id !== user.idUser) {
      throw new ForbiddenException('Bạn chỉ sửa được bình luận của mình');
    }

    const updated = await this.prisma.comments.update({
      where: { id },
      data: { content },
      select: COMMENT_SELECT,
    });

    return {
      ...this.toCommentResponse(updated),
      replies: updated.replies.map((reply) => this.toReplyResponse(reply)),
      replyCount: updated.replies.length,
    };
  }

  // Xoá bình luận: chủ sở hữu hoặc admin; câu trả lời bị xoá theo
  async remove(user: CurrentUserPayload, id: string) {
    const comment = await this.prisma.comments.findUnique({
      where: { id },
      select: {
        id: true,
        user_id: true,
        _count: { select: { replies: true } },
      },
    });

    if (!comment) {
      throw new NotFoundException('Không tìm thấy bình luận');
    }

    if (comment.user_id !== user.idUser && user.role !== 'admin') {
      throw new ForbiddenException('Bạn không có quyền xoá bình luận này');
    }

    await this.prisma.comments.delete({ where: { id } });

    return { id, deleted: true, deletedReplies: comment._count.replies };
  }

  private buildAdminCommentWhere(
    queryDto: QueryAdminCommentsDto,
  ): Prisma.commentsWhereInput {
    const where: Prisma.commentsWhereInput = {};

    if (queryDto.storyId) {
      where.story_id = queryDto.storyId;
    }

    if (queryDto.scope === 'reply') {
      where.parent_id = { not: null };
    } else if (queryDto.scope === 'story') {
      where.parent_id = null;
      where.chapter_id = null;
    } else if (queryDto.scope === 'chapter') {
      where.parent_id = null;
      where.chapter_id = { not: null };
    }

    if (queryDto.search) {
      where.OR = [
        { content: { contains: queryDto.search } },
        { users: { userName: { contains: queryDto.search } } },
        { stories: { title: { contains: queryDto.search } } },
      ];
    }

    return where;
  }

  private async resolveStory(storyIdOrSlug: string) {
    const story = await this.prisma.stories.findFirst({
      where: { OR: [{ id: storyIdOrSlug }, { slug: storyIdOrSlug }] },
      select: { id: true, title: true },
    });

    if (!story) {
      throw new NotFoundException('Không tìm thấy truyện');
    }

    return story;
  }

  private async resolveChapter(chapterId: string, storyId: string) {
    const chapter = await this.prisma.chapters.findUnique({
      where: { id: chapterId },
      select: { id: true, story_id: true },
    });

    if (!chapter) {
      throw new NotFoundException('Không tìm thấy chương');
    }

    if (chapter.story_id !== storyId) {
      throw new BadRequestException('Chương không thuộc truyện này');
    }

    return chapter;
  }

  private async findCommentOrFail(id: string) {
    const comment = await this.prisma.comments.findUnique({
      where: { id },
      select: { id: true, user_id: true },
    });

    if (!comment) {
      throw new NotFoundException('Không tìm thấy bình luận');
    }

    return comment;
  }

  private toCommentResponse(comment: CommentPayload) {
    return {
      id: comment.id,
      content: comment.content,
      parentId: comment.parent_id,
      chapterId: comment.chapter_id,
      position: comment.position,
      positionX: comment.position_x,
      createdAt: comment.created_at,
      user: this.toUserResponse(comment.users),
    };
  }

  private toReplyResponse(reply: CommentReplyPayload) {
    return {
      id: reply.id,
      content: reply.content,
      parentId: reply.parent_id,
      chapterId: reply.chapter_id,
      position: reply.position,
      positionX: reply.position_x,
      createdAt: reply.created_at,
      user: this.toUserResponse(reply.users),
    };
  }

  private toCommentWithContextResponse(comment: CommentWithContextPayload) {
    return {
      ...this.toReplyResponse(comment),
      story: comment.stories,
      chapter: comment.chapters,
      replyCount: comment._count.replies,
    };
  }

  private toUserResponse(
    user: Prisma.usersGetPayload<{ select: typeof COMMENT_USER_SELECT }>,
  ) {
    return {
      idUser: user.idUser,
      userName: user.userName,
      avatar: user.avatar,
    };
  }
}
