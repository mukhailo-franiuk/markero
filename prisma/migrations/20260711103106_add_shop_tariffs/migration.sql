-- CreateEnum
CREATE TYPE "Plan" AS ENUM ('FREE', 'MINI', 'PRO');

-- AlterTable
ALTER TABLE "Shop" ADD COLUMN     "plan" "Plan" NOT NULL DEFAULT 'FREE';

-- CreateIndex
CREATE INDEX "Shop_userId_idx" ON "Shop"("userId");
