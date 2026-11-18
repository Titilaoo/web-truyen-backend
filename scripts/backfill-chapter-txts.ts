/**
 * One-off: chuyển nội dung chương truyện chữ đang nằm trong database sang file
 * TXT trên Cloudflare R2 (vì từ nay DB chỉ giữ URL và cột chapters.content bị bỏ).
 *
 * Chạy TRƯỚC migration drop cột content:
 *   npx tsx scripts/backfill-chapter-txts.ts
 *
 * Script dùng raw SQL để vẫn biên dịch được sau khi cột content đã bị xoá;
 * chạy lại sau migration sẽ báo "không còn cột content" và dừng.
 */
import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { randomUUID } from 'node:crypto';

import { PrismaClient } from '../src/generated/prisma/client';
import { buildChapterTxt } from '../src/common/utils/chapter-text';

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    allowPublicKeyRetrieval: true,
  }),
});

const accountId = process.env.R2_ACCOUNT_ID?.trim() ?? '';
const endpoint =
  process.env.R2_ENDPOINT?.trim() ||
  (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '');
const bucket = process.env.R2_BUCKET_NAME?.trim() ?? '';
const publicUrl = (process.env.R2_PUBLIC_URL?.trim() ?? '').replace(/\/+$/, '');

const client = new S3Client({
  region: 'auto',
  endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID?.trim() ?? '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY?.trim() ?? '',
  },
});

async function main() {
  if (!endpoint || !bucket || !process.env.R2_ACCESS_KEY_ID) {
    throw new Error(
      'Chưa cấu hình Cloudflare R2 — không thể chuyển nội dung chương lên cloud',
    );
  }

  const rows = await prisma.$queryRawUnsafe<
    { id: string; title: string | null; content: string }[]
  >(
    "SELECT id, title, content FROM chapters WHERE content IS NOT NULL AND content <> '' AND content_txt_url IS NULL",
  );

  console.log(`📚 Cần chuyển ${rows.length} chương lên cloud`);

  let done = 0;
  let failed = 0;

  for (const row of rows) {
    const now = new Date();
    const key = `chapters/${now.getFullYear()}/${String(
      now.getMonth() + 1,
    ).padStart(2, '0')}/${randomUUID()}.txt`;

    try {
      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: Buffer.from(
            buildChapterTxt(row.title ?? '', row.content),
            'utf8',
          ),
          ContentType: 'text/plain; charset=utf-8',
          CacheControl: 'public, max-age=31536000, immutable',
        }),
      );

      await prisma.chapters.update({
        where: { id: row.id },
        data: {
          content_txt_url: publicUrl
            ? `${publicUrl}/${key}`
            : `${endpoint}/${bucket}/${key}`,
        },
      });

      done += 1;
    } catch (error) {
      failed += 1;
      console.error(
        `❌ Chương ${row.id} (${row.title ?? 'không tiêu đề'}): ${(error as Error).message}`,
      );
    }
  }

  console.log(`✅ Đã chuyển ${done} chương, lỗi ${failed} chương`);
}

main()
  .catch((error) => {
    console.error(`⛔ ${(error as Error).message}`);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
