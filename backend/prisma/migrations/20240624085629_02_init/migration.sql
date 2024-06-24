/*
  Warnings:

  - Added the required column `workDuration` to the `project_works` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `project_works` ADD COLUMN `workDuration` INTEGER NOT NULL;
