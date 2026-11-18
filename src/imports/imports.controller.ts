import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';

import { ImportsService, MAX_EPUB_SIZE, UploadedEpubFile } from './imports.service';
import { ImportNovelTextDto } from './dto/import-novel-text.dto';
import { CommitEpubImportDto } from './dto/commit-epub-import.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

// Windows/trình duyệt có thể gửi mimetype khác nhau cho file EPUB
const epubMulterOptions: MulterOptions = {
  limits: { fileSize: MAX_EPUB_SIZE, files: 1 },
  fileFilter: (_request, file, callback) => {
    const isEpub =
      /\.epub$/i.test(file.originalname) ||
      ['application/epub+zip', 'application/epub', 'application/zip'].includes(
        file.mimetype,
      );

    if (!isEpub) {
      callback(new BadRequestException('Chỉ chấp nhận file EPUB (.epub)'), false);
      return;
    }

    callback(null, true);
  },
};

@Controller('imports/novel')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class ImportsController {
  constructor(private readonly importsService: ImportsService) {}

  // Phương thức 1: admin dán/soạn nội dung → server chuẩn hoá, tạo TXT, đẩy lên R2
  @Post('text')
  importText(@Body() dto: ImportNovelTextDto) {
    return this.importsService.importText(dto);
  }

  // Phương thức 2: tải EPUB → server dò chương trong worker thread → trả bản xem trước
  @Post('epub/preview')
  @UseInterceptors(FileInterceptor('file', epubMulterOptions))
  previewEpub(@UploadedFile() file: UploadedEpubFile | undefined) {
    return this.importsService.previewEpub(file);
  }

  // Tạo chương từ bản xem trước đã chọn
  @Post('epub/:jobId')
  commitEpub(
    @Param('jobId') jobId: string,
    @Body() dto: CommitEpubImportDto,
  ) {
    return this.importsService.commitEpub(jobId, dto);
  }

  // Huỷ bản xem trước (đổi file khác hoặc rời trang)
  @Delete('epub/:jobId')
  discardPreview(@Param('jobId') jobId: string) {
    return this.importsService.discardPreview(jobId);
  }
}
