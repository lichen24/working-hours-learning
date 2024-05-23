/*
  Warnings:

  - You are about to drop the column `end` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `managerId` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `ownerId` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `start` on the `projects` table. All the data in the column will be lost.
  - Added the required column `endDate` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Added the required column `projectOwnerId` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startDate` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `projects` DROP FOREIGN KEY `projects_managerId_fkey`;

-- DropForeignKey
ALTER TABLE `projects` DROP FOREIGN KEY `projects_ownerId_fkey`;

-- AlterTable
ALTER TABLE `projects` DROP COLUMN `end`,
    DROP COLUMN `managerId`,
    DROP COLUMN `ownerId`,
    DROP COLUMN `start`,
    ADD COLUMN `endDate` DATE NOT NULL,
    ADD COLUMN `projectManagerId` VARCHAR(191) NULL,
    ADD COLUMN `projectOwnerId` VARCHAR(191) NOT NULL,
    ADD COLUMN `projectPhase` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `startDate` DATE NOT NULL;

-- CreateTable
CREATE TABLE `project_skills` (
    `skillId` VARCHAR(191) NOT NULL,
    `projectId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`skillId`, `projectId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `project_skills` ADD CONSTRAINT `project_skills_skillId_fkey` FOREIGN KEY (`skillId`) REFERENCES `skills`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `project_skills` ADD CONSTRAINT `project_skills_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `projects` ADD CONSTRAINT `projects_projectManagerId_fkey` FOREIGN KEY (`projectManagerId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `projects` ADD CONSTRAINT `projects_projectOwnerId_fkey` FOREIGN KEY (`projectOwnerId`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
