-- CreateTable
CREATE TABLE `site_settings` (
    `id` VARCHAR(50) NOT NULL,
    `facebook_page_url` VARCHAR(500) NULL,
    `updated_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
