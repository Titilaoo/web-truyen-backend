-- CreateTable
CREATE TABLE `reports` (
    `id` VARCHAR(50) NOT NULL,
    `reporter_id` INTEGER NOT NULL,
    `target_type` ENUM('chapter', 'comment') NOT NULL,
    `target_id` VARCHAR(50) NOT NULL,
    `target_label` VARCHAR(255) NOT NULL,
    `target_href` VARCHAR(500) NULL,
    `reason` VARCHAR(100) NOT NULL,
    `details` TEXT NULL,
    `status` ENUM('pending', 'resolved', 'dismissed') NOT NULL DEFAULT 'pending',
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `reviewed_at` DATETIME(0) NULL,
    `reviewed_by_id` INTEGER NULL,
    `resolution_note` VARCHAR(500) NULL,

    INDEX `reporter_id`(`reporter_id`),
    INDEX `reviewed_by_id`(`reviewed_by_id`),
    INDEX `status`(`status`),
    INDEX `target_type_target_id`(`target_type`, `target_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `reports` ADD CONSTRAINT `reports_ibfk_1` FOREIGN KEY (`reporter_id`) REFERENCES `users`(`idUser`) ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE `reports` ADD CONSTRAINT `reports_ibfk_2` FOREIGN KEY (`reviewed_by_id`) REFERENCES `users`(`idUser`) ON DELETE SET NULL ON UPDATE NO ACTION;
