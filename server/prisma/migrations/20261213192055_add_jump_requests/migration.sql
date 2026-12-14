-- AlterTable
ALTER TABLE "Member" ADD COLUMN     "approvedJumpRequestId" TEXT;

-- AlterTable
ALTER TABLE "Room" ADD COLUMN     "jumpRequestId" TEXT,
ADD COLUMN     "requestedJumpTime" DOUBLE PRECISION,
ADD COLUMN     "wasPlayingBeforeJumpRequest" BOOLEAN NOT NULL DEFAULT false;
