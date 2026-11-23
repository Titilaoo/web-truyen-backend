import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { CreateReportDto } from './dto/create-report.dto';
import { QueryReportsDto } from './dto/query-reports.dto';
import { UpdateReportDto } from './dto/update-report.dto';

const REPORT_SELECT = {
  id: true,
  target_type: true,
  target_id: true,
  target_label: true,
  target_href: true,
  reason: true,
  details: true,
  status: true,
  created_at: true,
  reviewed_at: true,
  resolution_note: true,
  reporter: {
    select: { idUser: true, userName: true },
  },
  reviewer: {
    select: { idUser: true, userName: true },
  },
} as const;

type ReportPayload = Prisma.reportsGetPayload<{
  select: typeof REPORT_SELECT;
}>;

type CurrentUserPayload = {
  idUser: number;
  role: string;
};

type ReportTarget = {
  label: string;
  href: string | null;
};

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  // Người dùng gửi báo cáo chương hoặc bình luận
  async create(user: CurrentUserPayload, createReportDto: CreateReportDto) {
    const target = await this.resolveTarget(
      createReportDto.targetType,
      createReportDto.targetId,
    );
    const reason = createReportDto.reason.trim();

    if (!reason) {
      throw new ConflictException('Vui lòng chọn lý do báo cáo');
    }

    const existing = await this.prisma.reports.findFirst({
      where: {
        reporter_id: user.idUser,
        target_type: createReportDto.targetType,
        target_id: createReportDto.targetId,
        status: 'pending',
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException(
        'Bạn đã báo cáo nội dung này và đang chờ xử lý',
      );
    }

    const report = await this.prisma.reports.create({
      data: {
        id: randomUUID(),
        reporter_id: user.idUser,
        target_type: createReportDto.targetType,
        target_id: createReportDto.targetId,
        target_label: target.label.slice(0, 255),
        target_href: target.href,
        reason,
        details: createReportDto.details?.trim() || null,
      },
      select: REPORT_SELECT,
    });

    return {
      ...this.toReportResponse(report),
      duplicate: false,
    };
  }

  // Admin xem và lọc toàn bộ báo cáo
  async findAllForAdmin(query: QueryReportsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const where: Prisma.reportsWhereInput = {};

    if (query.status && query.status !== 'all') {
      where.status = query.status;
    }

    if (query.targetType && query.targetType !== 'all') {
      where.target_type = query.targetType;
    }

    if (query.search) {
      where.OR = [
        { reason: { contains: query.search } },
        { details: { contains: query.search } },
        { target_label: { contains: query.search } },
        { reporter: { userName: { contains: query.search } } },
      ];
    }

    const [items, total, pending, resolved, dismissed] = await Promise.all([
      this.prisma.reports.findMany({
        where,
        orderBy: { created_at: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: REPORT_SELECT,
      }),
      this.prisma.reports.count({ where }),
      this.prisma.reports.count({ where: { status: 'pending' } }),
      this.prisma.reports.count({ where: { status: 'resolved' } }),
      this.prisma.reports.count({ where: { status: 'dismissed' } }),
    ]);

    return {
      items: items.map((report) => this.toReportResponse(report)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      summary: { pending, resolved, dismissed },
    };
  }

  // Admin đánh dấu đã xử lý hoặc bỏ qua báo cáo
  async update(
    user: CurrentUserPayload,
    id: string,
    updateReportDto: UpdateReportDto,
  ) {
    const existing = await this.prisma.reports.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundException('Không tìm thấy báo cáo');
    }

    const updated = await this.prisma.reports.update({
      where: { id },
      data: {
        status: updateReportDto.status,
        reviewed_at: new Date(),
        reviewed_by_id: user.idUser,
        resolution_note: updateReportDto.resolutionNote?.trim() || null,
      },
      select: REPORT_SELECT,
    });

    return this.toReportResponse(updated);
  }

  private async resolveTarget(
    targetType: 'chapter' | 'comment',
    targetId: string,
  ): Promise<ReportTarget> {
    if (targetType === 'chapter') {
      const chapter = await this.prisma.chapters.findUnique({
        where: { id: targetId },
        select: {
          id: true,
          number: true,
          title: true,
          stories: { select: { id: true, slug: true, title: true } },
        },
      });

      if (!chapter) {
        throw new NotFoundException('Không tìm thấy chương cần báo cáo');
      }

      return {
        label: `Chương ${chapter.number}${
          chapter.title ? `: ${chapter.title}` : ''
        } · ${chapter.stories.title}`,
        href: `/chapter/${chapter.stories.slug}/chapter-${chapter.number}`,
      };
    }

    const comment = await this.prisma.comments.findUnique({
      where: { id: targetId },
      select: {
        id: true,
        content: true,
        users: { select: { userName: true } },
        stories: { select: { id: true, slug: true, title: true } },
        chapters: { select: { id: true, number: true, title: true } },
      },
    });

    if (!comment) {
      throw new NotFoundException('Không tìm thấy bình luận cần báo cáo');
    }

    const preview =
      comment.content.length > 90
        ? `${comment.content.slice(0, 90)}…`
        : comment.content;

    return {
      label: `Bình luận của ${comment.users.userName}: ${preview}`,
      href: comment.chapters
        ? `/chapter/${comment.stories.slug}/chapter-${comment.chapters.number}`
        : `/story/${comment.stories.slug}`,
    };
  }

  private toReportResponse(report: ReportPayload) {
    return {
      id: report.id,
      targetType: report.target_type,
      targetId: report.target_id,
      targetLabel: report.target_label,
      targetHref: report.target_href,
      reason: report.reason,
      details: report.details,
      status: report.status,
      createdAt: report.created_at,
      reviewedAt: report.reviewed_at,
      resolutionNote: report.resolution_note,
      reporter: report.reporter,
      reviewer: report.reviewer,
    };
  }
}
