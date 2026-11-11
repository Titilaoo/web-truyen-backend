import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { QueryNotificationsDto } from './dto/query-notifications.dto';

const NOTIFICATION_SELECT = {
  id: true,
  type: true,
  title: true,
  message: true,
  is_read: true,
  created_at: true,
  related_id: true,
  story_id: true,
  chapter_id: true,
  comment_id: true,
  source_user: {
    select: { idUser: true, userName: true, avatar: true },
  },
  stories: {
    select: { id: true, slug: true, title: true, cover: true },
  },
  chapters: {
    select: { id: true, number: true, title: true },
  },
} as const;

type NotificationPayload = Prisma.notificationsGetPayload<{
  select: typeof NOTIFICATION_SELECT;
}>;

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  // Thông báo của chính mình, mới nhất trước
  async findAll(userId: number, queryDto: QueryNotificationsDto) {
    const page = queryDto.page ?? 1;
    const limit = queryDto.limit ?? 10;

    const where: Prisma.notificationsWhereInput = { user_id: userId };

    if (typeof queryDto.isRead === 'boolean') {
      where.is_read = queryDto.isRead;
    }

    if (queryDto.type) {
      where.type = queryDto.type;
    }

    const [items, total, unreadCount] = await Promise.all([
      this.prisma.notifications.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: NOTIFICATION_SELECT,
      }),
      this.prisma.notifications.count({ where }),
      this.countUnread(userId),
    ]);

    return {
      items: items.map((item) => this.toNotificationResponse(item)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        unreadCount,
      },
    };
  }

  // Số thông báo chưa đọc (để hiện badge trên header)
  async unreadCount(userId: number) {
    return { unreadCount: await this.countUnread(userId) };
  }

  // Đánh dấu một thông báo đã đọc (gọi lại vẫn 200)
  async markAsRead(userId: number, id: string) {
    const notification = await this.prisma.notifications.findFirst({
      where: { id, user_id: userId },
      select: { id: true, is_read: true },
    });

    if (!notification) {
      throw new NotFoundException('Không tìm thấy thông báo');
    }

    if (notification.is_read) {
      return { id, isRead: true, updated: false };
    }

    await this.prisma.notifications.update({
      where: { id },
      data: { is_read: true },
    });

    return { id, isRead: true, updated: true };
  }

  // Đánh dấu tất cả đã đọc
  async markAllAsRead(userId: number) {
    const { count } = await this.prisma.notifications.updateMany({
      where: { user_id: userId, is_read: false },
      data: { is_read: true },
    });

    return { updated: count, unreadCount: 0 };
  }

  private countUnread(userId: number) {
    return this.prisma.notifications.count({
      where: { user_id: userId, is_read: false },
    });
  }

  private toNotificationResponse(notification: NotificationPayload) {
    return {
      id: notification.id,
      type: notification.type,
      title: notification.title,
      message: notification.message,
      isRead: notification.is_read,
      createdAt: notification.created_at,
      relatedId: notification.related_id,
      storyId: notification.story_id,
      chapterId: notification.chapter_id,
      commentId: notification.comment_id,
      sourceUser: notification.source_user
        ? {
            idUser: notification.source_user.idUser,
            userName: notification.source_user.userName,
            avatar: notification.source_user.avatar,
          }
        : null,
      story: notification.stories
        ? {
            id: notification.stories.id,
            slug: notification.stories.slug,
            title: notification.stories.title,
            cover: notification.stories.cover,
          }
        : null,
      chapter: notification.chapters
        ? {
            id: notification.chapters.id,
            number: notification.chapters.number,
            title: notification.chapters.title,
          }
        : null,
    };
  }
}
