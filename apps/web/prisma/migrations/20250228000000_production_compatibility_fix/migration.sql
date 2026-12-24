-- Immediate production compatibility fix for Project and GymPayment
ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "category" TEXT;
ALTER TABLE "Project" ADD COLUMN IF NOT EXISTS "relationshipLabel" TEXT;

ALTER TABLE "GymPayment" ADD COLUMN IF NOT EXISTS "transactionRef" TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS "GymPayment_transactionRef_key" ON "GymPayment"("transactionRef");
