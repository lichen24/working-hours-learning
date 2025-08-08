/*
  Warnings:

  - Changed the type of `type` on the `roles` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "roles" DROP COLUMN "type",
ADD COLUMN     "type" TEXT NOT NULL;

-- DropEnum
DROP TYPE "RoleType";

-- CreateTable
CREATE TABLE "role_type" (
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "role_type_pkey" PRIMARY KEY ("name")
);

-- AddForeignKey
ALTER TABLE "roles" ADD CONSTRAINT "roles_type_fkey" FOREIGN KEY ("type") REFERENCES "role_type"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
