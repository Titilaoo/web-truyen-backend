import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { createHash, randomBytes, randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { RefreshDto } from './dto/refresh.dto';
import { LogoutDto } from './dto/logout.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { MailService } from '../mail/mail.service';

// Link đặt lại mật khẩu sống 30 phút, mỗi lần yêu cầu mới sẽ thu hồi link cũ
const PASSWORD_RESET_TTL_MS = 30 * 60 * 1000;
const PASSWORD_RESET_MESSAGE =
  'Nếu email tồn tại, link đặt lại mật khẩu đã được gửi.';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,

  ) { }

  private hashResetToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  // Gửi link đặt lại mật khẩu. Luôn trả cùng một thông báo để không lộ email có tồn tại hay không
  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const email = forgotPasswordDto.email.trim();
    const user = await this.prisma.users.findUnique({
      where: { email },
      select: {
        idUser: true,
        email: true,
        statuses: { select: { name: true } },
      },
    });

    if (!user || user.statuses.name !== 'active') {
      return { message: PASSWORD_RESET_MESSAGE };
    }

    const token = randomBytes(32).toString('hex');
    const now = new Date();

    await this.prisma.$transaction([
      // Chỉ giữ hiệu lực của link mới nhất
      this.prisma.password_reset_tokens.updateMany({
        where: { user_id: user.idUser, used_at: null },
        data: { used_at: now },
      }),
      this.prisma.password_reset_tokens.create({
        data: {
          id: randomUUID(),
          token_hash: this.hashResetToken(token),
          user_id: user.idUser,
          expires_at: new Date(now.getTime() + PASSWORD_RESET_TTL_MS),
        },
      }),
    ]);

    const frontendUrl =
      this.configService.get<string>('FRONTEND_URL')?.trim() || 'http://localhost:3000';
    const resetLink = `${frontendUrl.replace(/\/+$/, '')}/reset-password?token=${token}`;

    // Lỗi gửi mail không được làm request trả 500: nếu không, kẻ tấn công
    // phân biệt được email tồn tại (500) với email không tồn tại (200).
    try {
      await this.mailService.sendPasswordResetEmail(user.email, resetLink);
    } catch (error) {
      this.logger.error(
        `Không gửi được email đặt lại mật khẩu cho ${user.email}`,
        error instanceof Error ? error.stack : undefined,
      );
    }

    return { message: PASSWORD_RESET_MESSAGE };
  }

  // Đặt mật khẩu mới bằng token trong email
  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const tokenHash = this.hashResetToken(resetPasswordDto.token);
    const record = await this.prisma.password_reset_tokens.findFirst({
      where: {
        token_hash: tokenHash,
        used_at: null,
        expires_at: { gt: new Date() },
      },
      select: { id: true, user_id: true },
    });

    if (!record) {
      throw new BadRequestException(
        'Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn',
      );
    }

    const now = new Date();

    // Đánh dấu đã dùng trước khi đổi mật khẩu để hai request song song không cùng dùng một link
    const claimed = await this.prisma.password_reset_tokens.updateMany({
      where: { id: record.id, used_at: null, expires_at: { gt: now } },
      data: { used_at: now },
    });

    if (claimed.count !== 1) {
      throw new BadRequestException('Link đặt lại mật khẩu đã được sử dụng');
    }

    const password = await bcrypt.hash(resetPasswordDto.newPassword, 10);

    await this.prisma.users.update({
      where: { idUser: record.user_id },
      data: { password, last_update: now },
    });

    // Đổi mật khẩu xong thì đăng xuất mọi phiên cũ
    await this.prisma.refresh_tokens.updateMany({
      where: { user_id: record.user_id, revoked_at: null },
      data: { revoked_at: now },
    });

    return { message: 'Đặt lại mật khẩu thành công' };
  }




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
