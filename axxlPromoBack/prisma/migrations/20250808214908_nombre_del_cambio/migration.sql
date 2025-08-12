-- CreateTable
CREATE TABLE `UserType` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` ENUM('HOSPEDAJE', 'RESTAURANTE', 'TRANSPORTE', 'TOURS') NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_UsersOnTypes` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_UsersOnTypes_AB_unique`(`A`, `B`),
    INDEX `_UsersOnTypes_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_UsersOnTypes` ADD CONSTRAINT `_UsersOnTypes_A_fkey` FOREIGN KEY (`A`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_UsersOnTypes` ADD CONSTRAINT `_UsersOnTypes_B_fkey` FOREIGN KEY (`B`) REFERENCES `UserType`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
