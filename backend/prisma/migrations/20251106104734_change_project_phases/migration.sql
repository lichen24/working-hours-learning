/*
  Warnings:

  - You are about to drop the column `projectPhaseId` on the `users_positions` table. All the data in the column will be lost.
  - You are about to drop the column `roleId` on the `users_positions` table. All the data in the column will be lost.
  - You are about to drop the `project_phases` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[id]` on the table `users_positions` will be added. If there are existing duplicate values, this will fail.
  - The required column `id` was added to the `users_positions` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `projectId` to the `users_positions` table without a default value. This is not possible if the table is not empty.

*/

-- Step 1: Add new columns to users_positions
ALTER TABLE "users_positions" ADD COLUMN "id" TEXT;
UPDATE "users_positions" SET "id" = gen_random_uuid()::text WHERE "id" IS NULL;
ALTER TABLE "users_positions" ALTER COLUMN "id" SET NOT NULL;

ALTER TABLE "users_positions" ADD COLUMN "projectId" TEXT;
UPDATE "users_positions" up
SET "projectId" = pp."projectId"
FROM "project_phases" pp
WHERE up."projectPhaseId" = pp."id";
ALTER TABLE "users_positions" ALTER COLUMN "projectId" SET NOT NULL;

ALTER TABLE "users_positions" ADD COLUMN "phase" TEXT;

-- Step 2: CreateTable for project_member_roles
CREATE TABLE "project_member_roles" (
    "projectMemberId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endDate" TIMESTAMP(3)
);

-- Step 3: Migrate ALL existing role data to ProjectMemberRoles BEFORE dropping roleId
INSERT INTO "project_member_roles" ("projectMemberId", "roleId", "startDate", "endDate")
SELECT 
    "id" as "projectMemberId",
    "roleId",
    COALESCE("joinedAt", CURRENT_TIMESTAMP) as "startDate",
    "leftAt" as "endDate"
FROM "users_positions"
WHERE "roleId" IS NOT NULL;

-- Step 4: DropForeignKey
ALTER TABLE "project_phases" DROP CONSTRAINT "project_phases_projectId_fkey";
ALTER TABLE "users_positions" DROP CONSTRAINT "users_positions_projectPhaseId_fkey";
ALTER TABLE "users_positions" DROP CONSTRAINT "users_positions_roleId_fkey";

-- Step 5: DropIndex
DROP INDEX "users_positions_userId_projectPhaseId_roleId_key";

-- Step 6: AlterTable - NOW drop the old columns
ALTER TABLE "users_positions" DROP COLUMN "projectPhaseId";
ALTER TABLE "users_positions" DROP COLUMN "roleId";

-- Step 7: DropTable
DROP TABLE "project_phases";

-- Step 8: CreateTable for new project-phases
CREATE TABLE "project_phases" (
    "phase" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3)
);

-- Step 9: CreateIndex
CREATE UNIQUE INDEX "project_phases_phase_key" ON "project_phases"("phase");
CREATE UNIQUE INDEX "project_member_roles_projectMemberId_roleId_key" ON "project_member_roles"("projectMemberId", "roleId");
CREATE UNIQUE INDEX "users_positions_id_key" ON "users_positions"("id");

-- Step 10: AddForeignKey
ALTER TABLE "users_positions" ADD CONSTRAINT "users_positions_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "users_positions" ADD CONSTRAINT "users_positions_phase_fkey" FOREIGN KEY ("phase") REFERENCES "project_phases"("phase") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "project_member_roles" ADD CONSTRAINT "project_member_roles_projectMemberId_fkey" FOREIGN KEY ("projectMemberId") REFERENCES "users_positions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "project_member_roles" ADD CONSTRAINT "project_member_roles_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;