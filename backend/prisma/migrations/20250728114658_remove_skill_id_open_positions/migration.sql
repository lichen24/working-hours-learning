/*
  Warnings:

  - You are about to drop the column `skillId` on the `project_open_positions` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "project_open_positions" DROP CONSTRAINT "project_open_positions_skillId_fkey";

-- AlterTable
ALTER TABLE "project_open_positions" DROP COLUMN "skillId";
