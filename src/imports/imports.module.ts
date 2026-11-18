import { Module } from '@nestjs/common';

import { ImportsController } from './imports.controller';
import { ImportsService } from './imports.service';
import { EpubWorkerService } from './epub/epub-worker.service';
import { PrismaModule } from '../prisma/prisma.module';
import { UploadsModule } from '../uploads/uploads.module';

@Module({
  imports: [PrismaModule, UploadsModule],
  controllers: [ImportsController],
  providers: [ImportsService, EpubWorkerService],
})
export class ImportsModule {}
