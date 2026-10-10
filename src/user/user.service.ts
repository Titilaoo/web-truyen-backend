import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/createUser.dto';

import * as bcrypt from 'bcrypt';
import { PaginationDto } from '../common/types/pagination.dto';
import { UpdateUserDto } from './dto/updateUser.dto';
@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) { }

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
          create_at: true,
          last_update: true,
          roles: true,
          statuses: true,


        }
      }),

      this.prisma.users.count(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      items: users,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }
  async FindOne(id: number) {
    const userToId = await this.prisma.users.findUniqueOrThrow({
      where: {
        idUser: id
      },
      select: {
        idUser: true,
        userName: true,
        email: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,


      }
    });
    if (!userToId) {
      throw new NotFoundException('Không tìm thấy user');
    }
    return userToId;
  }

  async create(CreateUserDto: CreateUserDto) {

    const hashedPassword = await bcrypt.hash(
      CreateUserDto.password, 10
    )

    return this.prisma.users.create({
      data: {
        email: CreateUserDto.email,
        userName: CreateUserDto.userName,
        password: hashedPassword,
        create_at: new Date(),
        last_update: new Date(),
        role_id: "user",
        status_id: "active",
      },
      select: {
        idUser: true,
        userName: true,
        email: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,


      }
    })
  }

  async delete(id: number) {
    const user = await this.prisma.users.findUnique({
      where: {
        idUser: id,
      }
    })
    if (!user) {
      throw new NotFoundException("Không tìm thấy user");
    }
    return this.prisma.users.delete({
      where: {
        idUser: id,
      }
    })

  }

  async update(id: number, updateUserDto: UpdateUserDto) {

    const user = await this.prisma.users.findUnique({
      where: {
        idUser: id,
      },
    });
    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }
    const data: {
      userName?: string;
      email?: string;
      password?: string;

    } = {};

    if (updateUserDto.userName !== undefined) {
      data.userName = updateUserDto.userName;
    }
    if (updateUserDto.email !== undefined) {
      data.email = updateUserDto.email;
    }
    if (updateUserDto.password !== undefined) {
      data.password = await bcrypt.hash(
        updateUserDto.password, 10
      )
    }

    return this.prisma.users.update({
      where: {
        idUser: id,
      },
      data,
      select: {
        idUser: true,
        userName: true,
        email: true,
        create_at: true,
        last_update: true,
        roles: true,
        statuses: true,


      },
    })
  }
}
