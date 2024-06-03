/*
  Warnings:

  - The primary key for the `project_weeks` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `projectId` on the `project_weeks` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `project_weeks` DROP FOREIGN KEY `project_weeks_projectId_fkey`;

-- DropForeignKey
ALTER TABLE `project_works` DROP FOREIGN KEY `project_works_courseId_userId_projectId_weekId_fkey`;

-- AlterTable
ALTER TABLE `project_weeks` DROP PRIMARY KEY,
    DROP COLUMN `projectId`,
    ADD PRIMARY KEY (`courseId`, `userId`, `weekId`);

-- AddForeignKey
ALTER TABLE `project_works` ADD CONSTRAINT `project_works_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `projects`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `project_works` ADD CONSTRAINT `project_works_courseId_userId_weekId_fkey` FOREIGN KEY (`courseId`, `userId`, `weekId`) REFERENCES `project_weeks`(`courseId`, `userId`, `weekId`) ON DELETE RESTRICT ON UPDATE CASCADE;
