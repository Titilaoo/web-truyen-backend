-- Tóm tắt truyện cho phép tối đa 3000 ký tự (trước đây 255)
ALTER TABLE `stories` MODIFY `summary` VARCHAR(3000) NULL DEFAULT '...';
