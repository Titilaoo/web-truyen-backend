-- Nội dung chương truyện chữ chuyển hẳn sang file TXT trên Cloudflare R2.
-- Trước migration này đã chạy scripts/backfill-chapter-txts.ts để đẩy nội dung
-- các chương cũ lên cloud và điền chapters.content_txt_url.
ALTER TABLE `chapters` DROP COLUMN `content`;
