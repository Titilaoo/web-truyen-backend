-- Ảnh banner trang chủ do admin đặt (URL trên R2 hoặc đường dẫn nội bộ trong /public).
-- Nullable nên các bản ghi cũ vẫn dùng ảnh banner mặc định của web.
ALTER TABLE `site_settings` ADD COLUMN `banner_image_url` VARCHAR(1000) NULL;
