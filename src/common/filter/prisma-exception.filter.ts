import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter
  implements ExceptionFilter {
  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ) {
    const response = host.switchToHttp().getResponse();

    if (exception.code === 'P2002') {
      response.status(409).json({
        statusCode: 409,
        message: 'Dữ liệu đã tồn tại',
      });

      return;
    }

    response.status(500).json({
      statusCode: 500,
      message: 'Database error',
    });

    response.status(401).json({
      statusCode: 401,
      message: "Lỗi Xác Thực Từ Người Dùng",
    })
  }
}