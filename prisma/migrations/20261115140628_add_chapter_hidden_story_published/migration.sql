-- AlterTable
ALTER TABLE `chapters` ADD COLUMN `is_hidden` BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE `site_settings` MODIFY `id` VARCHAR(50) NOT NULL DEFAULT 'main';

-- AlterTable
ALTER TABLE `stories` ADD COLUMN `is_published` BOOLEAN NOT NULL DEFAULT true;
