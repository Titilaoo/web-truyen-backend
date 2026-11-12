
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) { }

  // Lấy danh sách user có phân trang
  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.prisma.users.findMany({
        skip,
        take: limit,
        select: {
          idUser: true,
          userName: true,
          email: true,
          avatar: true,
          create_at: true,
          last_update: true,
          roles: true,
          statuses: true,
        },
      }),

      this.prisma.users.count(),
    ]);

    return {
      items: users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Lấy thông tin một user
  async FindOne(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { idUser: id },
      select: {
        idUser: true,
        userName: true,
        email: true,
        avatar: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }

    return user;
  }

  // Tạo user
  async create(createUserDto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    return this.prisma.users.create({
      data: {
        email: createUserDto.email,
        userName: createUserDto.userName,
        password: hashedPassword,
        create_at: new Date(),
        last_update: new Date(),
        role_id: 'user',
        status_id: 'active',
      },
      select: {
        idUser: true,
        userName: true,
        email: true,
        avatar: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,
      },
    });
  }

  // Xóa user
  async delete(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { idUser: id },
      select: { idUser: true },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }

    return this.prisma.users.delete({
      where: { idUser: id },
      select: {
        idUser: true,
        userName: true,
        email: true,
      },
    });
  }

  // Cập nhật user
  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.users.findUnique({
      where: { idUser: id },
      select: { idUser: true },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }

    // Kiểm tra trùng tên đăng nhập / email với người dùng khác
    if (
      updateUserDto.userName !== undefined ||
      updateUserDto.email !== undefined
    ) {
      const duplicate = await this.prisma.users.findFirst({
        where: {
          idUser: { not: id },
          OR: [
            ...(updateUserDto.userName !== undefined
              ? [{ userName: updateUserDto.userName }]
              : []),
            ...(updateUserDto.email !== undefined
              ? [{ email: updateUserDto.email }]
              : []),
          ],
        },
        select: { idUser: true },
      });

      if (duplicate) {
        throw new ConflictException(
          'Tên người dùng hoặc email đã được sử dụng',
        );
      }
    }

    const data: {
      userName?: string;
      email?: string;
      password?: string;
      avatar?: string | null;
      last_update: Date;
    } = {
      last_update: new Date(),
    };

    if (updateUserDto.userName !== undefined) {
      data.userName = updateUserDto.userName.trim();
    }

    if (updateUserDto.email !== undefined) {
      data.email = updateUserDto.email.trim();
    }

    if (updateUserDto.avatar !== undefined) {
      data.avatar = updateUserDto.avatar.trim() || null;
    }

    if (updateUserDto.password !== undefined) {
      data.password = await bcrypt.hash(
        updateUserDto.password,
        10,
      );
    }

    return this.prisma.users.update({
      where: { idUser: id },
      data,
      select: {
        idUser: true,
        userName: true,
        email: true,
        avatar: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,
      },
    });
  }

  // Đổi mật khẩu: bắt buộc xác thực mật khẩu hiện tại
  async changePassword(id: number, changePasswordDto: ChangePasswordDto) {
    const user = await this.prisma.users.findUnique({
      where: { idUser: id },
      select: { idUser: true, password: true },
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }

    const valid = await bcrypt.compare(
      changePasswordDto.currentPassword,
      user.password,
    );

    if (!valid) {
      throw new BadRequestException('Mật khẩu hiện tại không đúng');
    }

    const password = await bcrypt.hash(changePasswordDto.newPassword, 10);

    await this.prisma.users.update({
      where: { idUser: id },
      data: { password, last_update: new Date() },
    });

    return { message: 'Đổi mật khẩu thành công' };
  }
}
