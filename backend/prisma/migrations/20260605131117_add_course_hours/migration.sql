/*
  Warnings:

  - You are about to drop the `playbook_entries` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `project_weeks` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `project_works` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updatedAt` to the `course_students` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "WorkingHoursStatus" AS ENUM ('PENDING', 'APPROVED', 'RESUBMITTED');

-- DropForeignKey
ALTER TABLE "playbook_entries" DROP CONSTRAINT "playbook_entries_courseId_fkey";

-- DropForeignKey
ALTER TABLE "playbook_entries" DROP CONSTRAINT "playbook_entries_studentId_fkey";

-- DropForeignKey
ALTER TABLE "project_weeks" DROP CONSTRAINT "project_weeks_courseId_fkey";

-- DropForeignKey
ALTER TABLE "project_weeks" DROP CONSTRAINT "project_weeks_projectId_fkey";

-- DropForeignKey
ALTER TABLE "project_weeks" DROP CONSTRAINT "project_weeks_userId_fkey";

-- DropForeignKey
ALTER TABLE "project_works" DROP CONSTRAINT "project_works_courseId_userId_weekId_projectId_fkey";

-- DropForeignKey
ALTER TABLE "project_works" DROP CONSTRAINT "project_works_projectId_fkey";

-- DropForeignKey
ALTER TABLE "project_works" DROP CONSTRAINT "project_works_roleId_fkey";

-- DropIndex
DROP INDEX "course_students_courseId_studentId_key";

-- AlterTable
ALTER TABLE "course_students" ADD COLUMN     "completedHours" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "surplusHours" DOUBLE PRECISION,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD CONSTRAINT "course_students_pkey" PRIMARY KEY ("courseId", "studentId");

-- DropTable
DROP TABLE "playbook_entries";

-- DropTable
DROP TABLE "project_weeks";

-- DropTable
DROP TABLE "project_works";

-- DropEnum
DROP TYPE "Semester";

-- DropEnum
DROP TYPE "WorkType";

-- CreateTable
CREATE TABLE "working_hour_entries" (
    "id" TEXT NOT NULL,
    "week" INTEGER NOT NULL,
    "courseId" TEXT NOT NULL,
    "status" "WorkingHoursStatus" NOT NULL,
    "approverId" TEXT,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "working_hour_entries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "working_hour_entry_revision" (
    "entryId" TEXT NOT NULL,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "projectMemberId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isRemote" BOOLEAN NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "comment" TEXT,
    "commenterId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "working_hour_entry_revision_pkey" PRIMARY KEY ("entryId","revision")
);

-- CreateTable
CREATE TABLE "used_entries" (
    "entryId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "used_entries_pkey" PRIMARY KEY ("entryId","courseId","studentId")
);

-- AddForeignKey
ALTER TABLE "working_hour_entries" ADD CONSTRAINT "working_hour_entries_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "working_hour_entries" ADD CONSTRAINT "working_hour_entries_approverId_fkey" FOREIGN KEY ("approverId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "working_hour_entry_revision" ADD CONSTRAINT "working_hour_entry_revision_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "working_hour_entries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "working_hour_entry_revision" ADD CONSTRAINT "working_hour_entry_revision_projectMemberId_roleId_fkey" FOREIGN KEY ("projectMemberId", "roleId") REFERENCES "project_member_roles"("projectMemberId", "roleId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "working_hour_entry_revision" ADD CONSTRAINT "working_hour_entry_revision_commenterId_fkey" FOREIGN KEY ("commenterId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "used_entries" ADD CONSTRAINT "used_entries_entryId_fkey" FOREIGN KEY ("entryId") REFERENCES "working_hour_entries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "used_entries" ADD CONSTRAINT "used_entries_courseId_studentId_fkey" FOREIGN KEY ("courseId", "studentId") REFERENCES "course_students"("courseId", "studentId") ON DELETE RESTRICT ON UPDATE CASCADE;
