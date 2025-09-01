-- AlterTable
ALTER TABLE "projects" ALTER COLUMN "name" SET DATA TYPE VARCHAR(60),
ALTER COLUMN "description" SET DATA TYPE VARCHAR(3000);

-- AlterTable
ALTER TABLE "role_type" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- RenameForeignKey
ALTER TABLE "roles" RENAME CONSTRAINT "roles_new_type_fkey" TO "roles_type_fkey";
