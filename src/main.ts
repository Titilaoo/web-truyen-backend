import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { PrismaExceptionFilter } from './common/filter/prisma-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }))
  app.useGlobalFilters(
    new PrismaExceptionFilter(),
  );

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
  )

  app.setGlobalPrefix('api');

  await app.listen(4000);
}

bootstrap();