/*
  Warnings:

  - The primary key for the `project_weeks` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[weekId]` on the table `project_weeks` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `weekId` to the `project_weeks` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `project_works` DROP FOREIGN KEY `project_works_courseId_userId_projectId_fkey`;

-- AlterTable
ALTER TABLE `project_weeks` DROP PRIMARY KEY,
    ADD COLUMN `weekId` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`courseId`, `userId`, `projectId`, `weekId`);

-- CreateIndex
CREATE UNIQUE INDEX `project_weeks_weekId_key` ON `project_weeks`(`weekId`);

-- AddForeignKey
ALTER TABLE `project_works` ADD CONSTRAINT `project_works_courseId_userId_projectId_weekId_fkey` FOREIGN KEY (`courseId`, `userId`, `projectId`, `weekId`) REFERENCES `project_weeks`(`courseId`, `userId`, `projectId`, `weekId`) ON DELETE RESTRICT ON UPDATE CASCADE;
