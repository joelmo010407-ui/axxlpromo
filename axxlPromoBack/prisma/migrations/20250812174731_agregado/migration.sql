/*
  Warnings:

  - Added the required column `imagenid` to the `Tours` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `tours` ADD COLUMN `imagenid` VARCHAR(191) NOT NULL;
