import {
  BadGatewayException,
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';

// Chỉ 3 định dạng ảnh được phép: JPG, PNG, WEBP
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export type AllowedImageType = (typeof ALLOWED_IMAGE_TYPES)[number];
export type UploadKind = 'cover' | 'page';

export const MAX_IMAGE_SIZE = 8 * 1024 * 1024; // 8MB / ảnh
export const MAX_BATCH_FILES = 20;
export const UPLOAD_KINDS: UploadKind[] = ['cover', 'page'];

// Bản TXT của chương truyện chữ (nhập hàng loạt) được lưu trong thư mục chapters/
export const MAX_CHAPTER_TXT_SIZE = 2 * 1024 * 1024; // 2MB / chương

// Nội dung chương truyện chữ chỉ tồn tại dưới dạng TXT trên R2;
// database chỉ giữ URL nên upload thất bại là chặn luôn việc tạo chương
export interface UploadedChapterTxt {
  url: string;
  key: string;
  size: number;
}

// Cache nội dung chương vừa đọc: truyện chữ hay được đọc lại liên tục
const CHAPTER_TXT_CACHE_TTL_MS = 10 * 60 * 1000;
const CHAPTER_TXT_CACHE_MAX = 200;

const EXTENSION_BY_TYPE: Record<AllowedImageType, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export interface UploadedImageFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export interface UploadedImage {
  url: string;
  key: string;
  contentType: AllowedImageType;
  size: number;
}

// Đọc chữ ký file để không tin tưởng hoàn toàn mimetype client gửi lên
function sniffImageType(buffer: Buffer): AllowedImageType | null {
  if (buffer.length < 12) {
    return null;
  }

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }

  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (pngSignature.every((byte, index) => buffer[index] === byte)) {
    return 'image/png';
  }

  const isRiff = buffer.subarray(0, 4).toString('ascii') === 'RIFF';
  const isWebp = buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  if (isRiff && isWebp) {
    return 'image/webp';
  }

  return null;
}

function readKind(value: unknown): UploadKind {
  return value === 'cover' ? 'cover' : 'page';
}

@Injectable()
export class UploadsService {
  private readonly logger = new Logger(UploadsService.name);
  private readonly client: S3Client | null;
  private readonly bucket: string;
  private readonly publicUrl: string;
  private readonly endpoint: string;
  private readonly txtCache = new Map<
    string,
    { text: string; expiresAt: number }
  >();

  constructor() {
    const accountId = process.env.R2_ACCOUNT_ID?.trim() ?? '';
    const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim() ?? '';
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim() ?? '';
    this.bucket = process.env.R2_BUCKET_NAME?.trim() ?? '';
    this.endpoint =
      process.env.R2_ENDPOINT?.trim() ||
      (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
    this.publicUrl = (process.env.R2_PUBLIC_URL?.trim() ?? '').replace(/\/+$/, '');

    const missing = [
      !accountId && !this.endpoint ? 'R2_ACCOUNT_ID/R2_ENDPOINT' : '',
      !accessKeyId ? 'R2_ACCESS_KEY_ID' : '',
      !secretAccessKey ? 'R2_SECRET_ACCESS_KEY' : '',
      !this.bucket ? 'R2_BUCKET_NAME' : '',
    ].filter(Boolean);

    if (missing.length > 0) {
      this.client = null;
      this.logger.warn(
        `Chưa cấu hình Cloudflare R2 (thiếu: ${missing.join(', ')}). Chức năng tải ảnh sẽ tạm đóng.`,
      );
      return;
    }

    this.client = new S3Client({
      region: 'auto',
      endpoint: this.endpoint,
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey },
    });

    if (!this.publicUrl) {
      this.logger.warn(
        'Chưa cấu hình R2_PUBLIC_URL: đường dẫn ảnh trả về sẽ trỏ tới endpoint S3 (không xem công khai được).',
      );
    } else if (/(yourdomain\.com|example\.com)$/i.test(this.publicUrl)) {
      this.logger.warn(
        `R2_PUBLIC_URL đang là giá trị mẫu (${this.publicUrl}). Hãy thay bằng domain công khai thật của bucket (r2.dev hoặc custom domain).`,
      );
    }
  }

  // Tạo object key theo cấu trúc covers|pages / năm / tháng / uuid.ext
  private buildKey(kind: UploadKind, contentType: AllowedImageType): string {
    return this.buildFolderKey(kind === 'cover' ? 'covers' : 'pages', EXTENSION_BY_TYPE[contentType]);
  }

  private buildFolderKey(folder: 'covers' | 'pages' | 'chapters', extension: string): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');

    return `${folder}/${year}/${month}/${randomUUID()}.${extension}`;
  }

  private buildPublicUrl(key: string): string {
    if (this.publicUrl) {
      return `${this.publicUrl}/${key}`;
    }

    return `${this.endpoint}/${this.bucket}/${key}`;
  }

  private assertFile(file: UploadedImageFile | undefined): UploadedImageFile {
    if (!file?.buffer?.length) {
      throw new BadRequestException('Thiếu file ảnh để tải lên');
    }

    if (file.size > MAX_IMAGE_SIZE) {
      throw new BadRequestException(
        `Ảnh vượt quá dung lượng cho phép (tối đa ${MAX_IMAGE_SIZE / (1024 * 1024)}MB)`,
      );
    }

    return file;
  }

  private resolveType(file: UploadedImageFile): AllowedImageType {
    const detected = sniffImageType(file.buffer);

    if (!detected) {
      throw new BadRequestException('Chỉ chấp nhận ảnh định dạng JPG, PNG hoặc WEBP');
    }

    if (detected !== file.mimetype) {
      throw new BadRequestException(
        `Nội dung file không khớp định dạng khai báo (${file.mimetype}). Chỉ chấp nhận JPG, PNG hoặc WEBP`,
      );
    }

    return detected;
  }

  async uploadImage(rawFile: UploadedImageFile | undefined, rawKind: unknown): Promise<UploadedImage> {
    const file = this.assertFile(rawFile);

    if (!this.client) {
      throw new ServiceUnavailableException(
        'Chưa cấu hình Cloudflare R2 trên máy chủ, không thể tải ảnh lên',
      );
    }

    const contentType = this.resolveType(file);
    const kind = readKind(rawKind);
    const key = this.buildKey(kind, contentType);

    try {
      await this.client.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: file.buffer,
          ContentType: contentType,
          CacheControl: 'public, max-age=31536000, immutable',
        }),
      );
    } catch (error) {
      this.logger.error(`Tải ảnh lên R2 thất bại: ${(error as Error).message}`);
      throw new ServiceUnavailableException(
        'Không tải được ảnh lên Cloudflare R2, vui lòng thử lại',
      );
    }

    return {
      url: this.buildPublicUrl(key),
      key,
      contentType,
      size: file.size,
    };
  }

  // Tách object key từ URL công khai, chỉ chấp nhận ảnh nằm trong covers/ hoặc pages/
  private resolveObjectKey(rawUrl: unknown): string {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
      throw new BadRequestException('Thiếu URL ảnh cần xoá');
    }

    const value = rawUrl.trim();

    try {
      // Kiểm tra URL hợp lệ trước khi so khớp tiền tố
      new URL(value);
    } catch {
      throw new BadRequestException('URL ảnh không hợp lệ');
    }

    const prefixes = [
      this.publicUrl,
      this.bucket ? `${this.endpoint}/${this.bucket}` : '',
    ].filter(Boolean);

    const matched = prefixes.find((prefix) =>
      value.startsWith(`${prefix}/`),
    );

    if (!matched) {
      throw new BadRequestException(
        'Ảnh không thuộc Cloudflare R2 của hệ thống nên không thể xoá',
      );
    }

    const key = decodeURIComponent(value.slice(matched.length + 1).split('?')[0]);

    // Chặn xoá ngoài các thư mục upload (và chặn path traversal)
    if (!/^(covers|pages|chapters)\/\d{4}\/\d{2}\/[A-Za-z0-9-]+\.(jpg|png|webp|txt)$/.test(key)) {
      throw new BadRequestException('Đường dẫn ảnh không hợp lệ để xoá');
    }

    return key;
  }

  // Xoá ảnh trên R2 (dùng khi thay ảnh bìa hoặc dọn ảnh vừa tải nhưng lưu thất bại)
  async deleteImageByUrl(rawUrl: unknown) {
    const key = this.resolveObjectKey(rawUrl);

    if (!this.client) {
      throw new ServiceUnavailableException(
        'Chưa cấu hình Cloudflare R2 trên máy chủ, không thể xoá ảnh',
      );
    }

    try {
      await this.client.send(
        new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
      );
    } catch (error) {
      this.logger.error(`Xoá ảnh trên R2 thất bại: ${(error as Error).message}`);
      throw new ServiceUnavailableException(
        'Không xoá được ảnh trên Cloudflare R2, vui lòng thử lại',
      );
    }

    return { key, deleted: true };
  }

  // Lưu bản TXT của một chương truyện chữ lên R2 (chapters/năm/tháng/uuid.txt)
  async uploadChapterTxt(content: string): Promise<UploadedChapterTxt> {
    const body = Buffer.from(content, 'utf8');
    const size = body.byteLength;

    if (size === 0) {
      throw new BadRequestException('Nội dung chương rỗng, không thể tạo file TXT');
    }

    if (size > MAX_CHAPTER_TXT_SIZE) {
      throw new BadRequestException(
        `Chương vượt quá ${MAX_CHAPTER_TXT_SIZE / (1024 * 1024)}MB, hãy chia nhỏ chương`,
      );
    }

    // Nội dung chương không lưu vào DB nên chưa cấu hình R2 là không thể đăng chương
    if (!this.client) {
      throw new ServiceUnavailableException(
        'Chưa cấu hình Cloudflare R2 trên máy chủ: nội dung chương chỉ lưu trên cloud nên không thể đăng chương lúc này',
      );
    }

    const key = this.buildFolderKey('chapters', 'txt');

    try {
      await this.client.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: body,
          ContentType: 'text/plain; charset=utf-8',
          CacheControl: 'public, max-age=31536000, immutable',
        }),
      );
    } catch (error) {
      this.logger.error(`Tải TXT chương lên R2 thất bại: ${(error as Error).message}`);
      throw new ServiceUnavailableException(
        'Không tải được file TXT lên Cloudflare R2, vui lòng thử lại',
      );
    }

    return { url: this.buildPublicUrl(key), key, size };
  }

  // Đọc lại nội dung chương từ R2 (có cache RAM) — DB chỉ giữ URL của file TXT
  async fetchChapterTxt(url: string): Promise<string> {
    const cached = this.txtCache.get(url);

    if (cached && cached.expiresAt > Date.now()) {
      return cached.text;
    }

    if (!this.client) {
      throw new ServiceUnavailableException(
        'Chưa cấu hình Cloudflare R2 trên máy chủ, không đọc được nội dung chương',
      );
    }

    const key = this.resolveObjectKey(url);

    try {
      const result = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      );

      const text = (await result.Body?.transformToString('utf-8')) ?? '';
      this.cacheChapterTxt(url, text);

      return text;
    } catch (error) {
      this.logger.error(
        `Đọc TXT chương trên R2 thất bại (${key}): ${(error as Error).message}`,
      );
      throw new BadGatewayException(
        'Không đọc được nội dung chương từ Cloudflare R2, vui lòng thử lại',
      );
    }
  }

  // Cache nhỏ dạng FIFO: đủ giữ các chương đang được đọc, không phình RAM
  private cacheChapterTxt(url: string, text: string) {
    if (this.txtCache.size >= CHAPTER_TXT_CACHE_MAX) {
      const oldest = this.txtCache.keys().next().value;

      if (oldest) {
        this.txtCache.delete(oldest);
      }
    }

    this.txtCache.set(url, {
      text,
      expiresAt: Date.now() + CHAPTER_TXT_CACHE_TTL_MS,
    });
  }

  // Nội dung chương vừa đổi: bỏ cache của file cũ để không trả bản cũ
  forgetChapterTxt(url: string) {
    this.txtCache.delete(url);
  }

  async uploadImages(
    rawFiles: UploadedImageFile[] | undefined,
    rawKind: unknown,
  ): Promise<UploadedImage[]> {
    if (!rawFiles?.length) {
      throw new BadRequestException('Thiếu file ảnh để tải lên');
    }

    if (rawFiles.length > MAX_BATCH_FILES) {
      throw new BadRequestException(`Mỗi lần chỉ được tải tối đa ${MAX_BATCH_FILES} ảnh`);
    }

    const uploaded: UploadedImage[] = [];

    for (const file of rawFiles) {
      uploaded.push(await this.uploadImage(file, rawKind));
    }

    return uploaded;
  }
}
