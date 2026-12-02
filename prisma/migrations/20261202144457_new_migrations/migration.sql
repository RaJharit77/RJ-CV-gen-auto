-- CreateTable
CREATE TABLE "Resume" (
    "id" TEXT NOT NULL,
    "profileFr" JSONB,
    "experienceFr" JSONB,
    "educationFr" JSONB,
    "skillsFr" JSONB,
    "profileEn" JSONB,
    "experienceEn" JSONB,
    "educationEn" JSONB,
    "skillsEn" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Resume_pkey" PRIMARY KEY ("id")
);
