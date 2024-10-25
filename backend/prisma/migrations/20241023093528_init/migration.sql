/*
  Warnings:

  - You are about to drop the `UserConfirmationToken` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "UserConfirmationToken" DROP CONSTRAINT "UserConfirmationToken_userId_fkey";

-- DropTable
DROP TABLE "UserConfirmationToken";

-- CreateTable
CREATE TABLE "user_confirmation_tokens" (
    "token" TEXT NOT NULL,
    "type" "UserConfirmationTokenType" NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiredAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_confirmation_tokens_pkey" PRIMARY KEY ("token")
);

-- AddForeignKey
ALTER TABLE "user_confirmation_tokens" ADD CONSTRAINT "user_confirmation_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
