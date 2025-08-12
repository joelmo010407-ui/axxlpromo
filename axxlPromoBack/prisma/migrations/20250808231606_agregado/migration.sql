/*
  Warnings:

  - You are about to drop the column `name` on the `usertype` table. All the data in the column will be lost.
  - Added the required column `type` to the `UserType` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `usertype` DROP COLUMN `name`,
    ADD COLUMN `type` ENUM('HOSPEDAJE', 'RESTAURANTE', 'TRANSPORTE', 'TOURS') NOT NULL;
