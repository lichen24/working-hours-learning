/*
  Warnings:

  - You are about to drop the column `color` on the `roles` table. All the data in the column will be lost.
  - You are about to drop the column `color` on the `skills` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `peer_assessments` MODIFY `freeWord` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `roles` DROP COLUMN `color`;

-- AlterTable
ALTER TABLE `self_assessments` MODIFY `freeWord` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `skills` DROP COLUMN `color`;
