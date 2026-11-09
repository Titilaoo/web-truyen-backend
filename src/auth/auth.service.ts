import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler.js';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { RefreshDto } from './dto/refresh.dto';
import { LogoutDto } from './dto/logout.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,

  ) { }




  private async createRefreshToken(userId: number) {
    const secret = this.configService.getOrThrow<string>(
      'JWT_REFRESH_SECRET',
    );

    const jti = randomUUID();

    const refreshToken = await this.jwtService.signAsync({
      sub: userId,
      jti,
    },
      {
        secret,
        expiresIn: '7d',
      },

    );

    const tokenHash = await bcrypt.hash(refreshToken, 10);


    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000,
    )

    await this.prisma.refresh_tokens.create(
      {
        data: {
          id: jti,
          token_hash: tokenHash,
          user_id: userId,
          expires_at: expiresAt,
        }
      }
    )
    return refreshToken;
  };

  async refresh(refreshDto: RefreshDto) {
    const secret = this.configService.getOrThrow<string>(
      'JWT_REFRESH_SECRET',
    );
    let payload: { sub: number; jti: string };

    try {
      payload = await this.jwtService.verifyAsync(refreshDto.refreshToken, {
        secret,
      });
    }
    catch {
      throw new UnauthorizedException(
        'Refresh Token không hợp lệ hoặc đã hết hạn',
      )
    }
    if (!Number.isInteger(payload.sub) || typeof payload.jti !== 'string') {
      throw new UnauthorizedException('Refresh Token không hợp lệ');
    }

    const record = await this.prisma.refresh_tokens.findUnique({
      where: {
        id: payload.jti,
      }
    });

    if (!record ||
      record.user_id !== payload.sub ||
      record.revoked_at !== null ||
      record.expires_at.getTime() <= Date.now()) {
      throw new UnauthorizedException(
        'Refresh Token không hợp lệ hoặc đã bị thu hồi'
      )
    }

    const matches = await bcrypt.compare(
      refreshDto.refreshToken,
      record.token_hash,
    )

    if (!matches) {
      throw new UnauthorizedException('Refresh Token không hợp lệ');
    }

    const user = await this.prisma.users.findUnique({
      where: { idUser: payload.sub },
      select: {
        idUser: true,
        email: true,
        roles: { select: { name: true } },
        statuses: { select: { name: true } },
      }
    });

    if (!user || user.statuses.name !== 'active') {
      throw new UnauthorizedException('Tài khoản Không Hoạt Động');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.idUser,
      email: user.email,
      role: user.roles.name,
    })

    const newRefreshToken = await this.createRefreshToken(user.idUser);

    const result = await this.prisma.refresh_tokens.updateMany({
      where: {
        id: record.id,
        revoked_at: null,
        expires_at: { gt: new Date() },
      },
      data: {
        revoked_at: new Date(),

      }
    })
    if (result.count !== 1) {
      // Một request khác có thể đã dùng token này trước.
      // Thu hồi token mới vừa tạo để không để lại token mồ côi.
      const newPayload = await this.jwtService.verifyAsync<{
        jti: string;
      }>(newRefreshToken, { secret });

      await this.prisma.refresh_tokens.updateMany({
        where: {
          id: newPayload.jti,
          revoked_at: null,
        },
        data: { revoked_at: new Date() },
      });

      throw new UnauthorizedException(
        'Refresh Token đã được sử dụng',
      );
    }

    return {
      accessToken,
      refreshToken: newRefreshToken,
      tokenType: 'Bearer',
      expiresIn: '15m',
    };

  }



  async login(loginDto: LoginDto) {
    const user = await this.prisma.users.findUnique({
      where: {
        email: loginDto.email,
      },
      select: {
        idUser: true,
        userName: true,
        email: true,
        password: true,
        roles: {
          select: {
            name: true,
          },
        },
        statuses: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException(
        'Email hoặc mật khẩu không chính xác',
      );
    }

    const passwordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!passwordValid) {
      throw new UnauthorizedException(
        'Email hoặc mật khẩu không chính xác',
      );
    }

    if (user.statuses.name !== 'active') {
      throw new UnauthorizedException(
        'Tài khoản không hoạt động',
      );
    }

    const payload = {
      sub: user.idUser,
      email: user.email,
      role: user.roles.name,
    };

    const accessToken = await this.jwtService.signAsync(payload);
    const refreshToken = await this.createRefreshToken(
      user.idUser
    )

    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: '15m',
      user: {
        idUser: user.idUser,
        userName: user.userName,
        email: user.email,
        role: user.roles.name,
      },
    };
  }

  async logout(logoutDto: LogoutDto) {
    const secret = this.configService.getOrThrow<string>(
      'JWT_REFRESH_SECRET',
    )

    let payload: { sub: number, jti: string };

    try {
      payload =  await this.jwtService.verifyAsync(logoutDto.refreshToken, {
        secret,
      })
    }
    catch {
      throw new UnauthorizedException('Refresh Token không hợp lệ hoặc đã hết hạn');
    }

    if (
      !Number.isInteger(payload.sub) ||
      typeof payload.jti !== 'string'
    ) {
      throw new UnauthorizedException('Refresh Token không hợp lệ');
    }

    const record = await this.prisma.refresh_tokens.findUnique({
      where: {
        id: payload.jti,

      }
    })

    if (
      !record ||
      record.user_id !== payload.sub ||
      record.revoked_at !== null ||
      record.expires_at.getTime() <= Date.now()
    ) {
      throw new UnauthorizedException(
        'Refresh Token không hợp lệ hoặc đã bị thu hồi',
      );
    }
    const matches = await bcrypt.compare(
      logoutDto.refreshToken,
      record.token_hash,
    )

    if (!matches) {
      throw new UnauthorizedException('Refresh Token không hợp lệ');
    }

    const result = await this.prisma.refresh_tokens.updateMany({
      where: {
        id: record.id,
        revoked_at: null,
        expires_at: { gt: new Date() },
      },
      data: {
        revoked_at: new Date(),
      },
    });

    if (result.count !== 1) {
      throw new UnauthorizedException(
        'Refresh Token đã được thu hồi',
      );
    }

    return {
      message: 'Đăng xuất thành công',
    };


  }




  async register(registerDto: RegisterDto) {
    const exitedUser = await this.prisma.users.findFirst({

      where: {
        OR: [
          { email: registerDto.email },
          { userName: registerDto.userName }
        ]
      },
      select: {
        idUser: true,
      }
    })
    if (exitedUser) {
      throw new ConflictException("Đã tồn tại người dùng!");
    }
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    const user = await this.prisma.users.create({
      data: {
        email: registerDto.email,
        userName: registerDto.userName,
        password: hashedPassword,
        roles: {
          connect: { id: 'user' }
        },
        statuses: {
          connect: { id: 'active' }
        },
        create_at: new Date(),
        last_update: new Date(),

      },
      select: {
        userName: true,
        email: true,
        roles: true,
        statuses: true,
      }
    })
    return user;
  }
}
