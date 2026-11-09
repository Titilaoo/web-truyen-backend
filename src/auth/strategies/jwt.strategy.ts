import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../../prisma/prisma.service';
@Injectable()
export class JWTtrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService, private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>(
        'JWT_ACCESS_SECRET',
      ),
    })
  }

  async validate(payload: {
    sub: number;
    email: string;
  }) {
    if (!payload.sub || !payload.email) {
      throw new UnauthorizedException('Token không hợp lê!');
    }

    const user = await this.prisma.users.findUnique({
      where: {
        idUser:payload.sub,
      },
      
      select: {
        idUser: true,
        userName: true,
        email: true,
        roles: {
          select: {
            name: true,
          },
        },
        statuses: {
          select: {
            name: true,
          }
        }
      }
    })

    if(!user|| user.statuses.name !== 'active'){
      throw new UnauthorizedException(
        'Tài khoản không tồn tại hoặc đã bị khóa'
      )
    }

    return {
      idUser: user.idUser,
      userName: user.userName,
      email: user.email,
      role: user.roles.name,
    }
  }


}