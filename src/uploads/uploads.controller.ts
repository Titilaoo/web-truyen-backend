import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Post,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';

import {
  ALLOWED_IMAGE_TYPES,
  MAX_BATCH_FILES,
  MAX_IMAGE_SIZE,
  UploadedImageFile,
  UploadsService,
} from './uploads.service';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

// Chặn ngay từ tầng multer: chỉ nhận mimetype ảnh JPG/PNG/WEBP
const imageMulterOptions: MulterOptions = {
  limits: { fileSize: MAX_IMAGE_SIZE, files: MAX_BATCH_FILES },
  fileFilter: (_request, file, callback) => {
    if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.mimetype)) {
      callback(new BadRequestException('Chỉ cho phép tải ảnh JPG, PNG hoặc WEBP'), false);
      return;
    }

    callback(null, true);
  },
};

@Controller('uploads')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  // Admin tải 1 ảnh (ảnh bìa truyện) lên Cloudflare R2
  @Post('image')
  @UseInterceptors(FileInterceptor('file', imageMulterOptions))
  uploadImage(
    @UploadedFile() file: UploadedImageFile | undefined,
    @Body('kind') kind?: string,
  ) {
    return this.uploadsService.uploadImage(file, kind);
  }

  // Admin xoá 1 ảnh đã tải lên R2 (thay ảnh bìa, dọn ảnh thừa)
  @Delete('image')
  deleteImage(@Body('url') url?: string) {
    return this.uploadsService.deleteImageByUrl(url);
  }

  // Admin tải nhiều ảnh một lần (ảnh nội dung của chương truyện tranh)
  @Post('images')
  @UseInterceptors(FilesInterceptor('files', MAX_BATCH_FILES, imageMulterOptions))
  uploadImages(
    @UploadedFiles() files: UploadedImageFile[] | undefined,
    @Body('kind') kind?: string,
  ) {
    return this.uploadsService.uploadImages(files, kind);
  }
}
