import { Module } from '@nestjs/common';

import { ChaptersController } from './chapters.controller';
import { ChaptersService } from './chapters.service';
import { PrismaModule } from '../prisma/prisma.module';
import { StoriesModule } from '../stories/stories.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { UploadsModule } from '../uploads/uploads.module';

@Module({
  imports: [PrismaModule, StoriesModule, NotificationsModule, UploadsModule],
  controllers: [ChaptersController],
  providers: [ChaptersService],
  exports: [ChaptersService],
})
export class ChaptersModule {}
