/*
  Warnings:

  - You are about to drop the `_usersontypes` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `userId` to the `UserType` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `_usersontypes` DROP FOREIGN KEY `_UsersOnTypes_A_fkey`;

-- DropForeignKey
ALTER TABLE `_usersontypes` DROP FOREIGN KEY `_UsersOnTypes_B_fkey`;

-- AlterTable
ALTER TABLE `admintoken` MODIFY `level` ENUM('ADMIN', 'ULTRA', 'PLUS', 'BASIC', 'DISABLED') NOT NULL;

-- AlterTable
ALTER TABLE `user` MODIFY `level` ENUM('ADMIN', 'ULTRA', 'PLUS', 'BASIC', 'DISABLED') NOT NULL DEFAULT 'BASIC';

-- AlterTable
ALTER TABLE `usertype` ADD COLUMN `userId` INTEGER NOT NULL;

-- DropTable
DROP TABLE `_usersontypes`;

-- AddForeignKey
ALTER TABLE `UserType` ADD CONSTRAINT `UserType_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
