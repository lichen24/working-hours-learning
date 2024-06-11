/*
  Warnings:

  - The primary key for the `users_positions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `roleId` on the `users_positions` table. All the data in the column will be lost.
  - The required column `id` was added to the `users_positions` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropForeignKey
ALTER TABLE `users_positions` DROP FOREIGN KEY `users_positions_roleId_fkey`;

-- AlterTable
ALTER TABLE `users_positions` DROP PRIMARY KEY,
    DROP COLUMN `roleId`,
    ADD COLUMN `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- CreateTable
CREATE TABLE `projectMember_roles` (
    `projectMemberId` VARCHAR(191) NOT NULL,
    `roleId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`projectMemberId`, `roleId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `projectMember_roles` ADD CONSTRAINT `projectMember_roles_projectMemberId_fkey` FOREIGN KEY (`projectMemberId`) REFERENCES `users_positions`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `projectMember_roles` ADD CONSTRAINT `projectMember_roles_roleId_fkey` FOREIGN KEY (`roleId`) REFERENCES `roles`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
