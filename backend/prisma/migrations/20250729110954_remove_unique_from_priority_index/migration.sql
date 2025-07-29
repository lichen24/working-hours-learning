-- DropIndex
DROP INDEX "courses_priorityIndex_key";

-- AlterTable
ALTER TABLE "courses" ALTER COLUMN "priorityIndex" DROP NOT NULL,
ALTER COLUMN "priorityIndex" DROP DEFAULT;
DROP SEQUENCE "courses_priorityIndex_seq";
