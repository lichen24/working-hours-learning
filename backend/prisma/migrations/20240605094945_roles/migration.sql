/*
  Warnings:

  - You are about to drop the column `role` on the `project_works` table. All the data in the column will be lost.
  - Added the required column `roleId` to the `project_works` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `project_works_courseId_userId_projectId_weekId_fkey` ON `project_works`;

-- AlterTable
ALTER TABLE `project_works` DROP COLUMN `role`,
    ADD COLUMN `roleId` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `project_works` ADD CONSTRAINT `project_works_roleId_fkey` FOREIGN KEY (`roleId`) REFERENCES `roles`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
