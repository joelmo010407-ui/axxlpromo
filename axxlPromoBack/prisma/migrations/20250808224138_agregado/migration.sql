/*
  Warnings:

  - You are about to drop the column `type` on the `admintoken` table. All the data in the column will be lost.
  - Added the required column `level` to the `AdminToken` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `admintoken` DROP COLUMN `type`,
    ADD COLUMN `level` ENUM('ADMIN', 'ULTRA', 'PLUS', 'BASIC') NOT NULL;
