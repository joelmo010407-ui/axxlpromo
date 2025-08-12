-- AlterTable
ALTER TABLE `user` MODIFY `level` ENUM('ONE', 'TWP', 'TREE') NOT NULL DEFAULT 'ONE';
