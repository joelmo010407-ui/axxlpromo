/*
  Warnings:

  - Added the required column `type` to the `AdminToken` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `admintoken` ADD COLUMN `type` ENUM('HOSPEDAJE', 'RESTAURANTE', 'TRANSPORTE', 'TOURS') NOT NULL;
