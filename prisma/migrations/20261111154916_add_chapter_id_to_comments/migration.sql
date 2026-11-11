-- AlterTable
ALTER TABLE `comments` ADD COLUMN `chapter_id` VARCHAR(50) NULL;

-- CreateIndex
CREATE INDEX `chapter_id` ON `comments`(`chapter_id`);

-- AddForeignKey
ALTER TABLE `comments` ADD CONSTRAINT `comments_ibfk_3` FOREIGN KEY (`chapter_id`) REFERENCES `chapters`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION;
