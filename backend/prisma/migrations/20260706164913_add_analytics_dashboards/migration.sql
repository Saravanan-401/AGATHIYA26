-- AlterTable
ALTER TABLE "Donation" ADD COLUMN     "source" TEXT NOT NULL DEFAULT 'Website';

-- CreateTable
CREATE TABLE "BeneficiaryAnalytics" (
    "id" SERIAL NOT NULL,
    "projectsSupported" INTEGER NOT NULL DEFAULT 0,
    "beneficiariesHelped" INTEGER NOT NULL DEFAULT 0,
    "familiesSupported" INTEGER NOT NULL DEFAULT 0,
    "childrenEducated" INTEGER NOT NULL DEFAULT 0,
    "patientsTreated" INTEGER NOT NULL DEFAULT 0,
    "mealsServed" INTEGER NOT NULL DEFAULT 0,
    "treesPlanted" INTEGER NOT NULL DEFAULT 0,
    "animalsRescued" INTEGER NOT NULL DEFAULT 0,
    "scholarshipsGiven" INTEGER NOT NULL DEFAULT 0,
    "womenEmpowered" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BeneficiaryAnalytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FinancialDashboard" (
    "id" SERIAL NOT NULL,
    "fundsCollected" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "platformFee" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "gatewayCharges" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "refunds" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "pendingSettlements" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "completedSettlements" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "withdrawals" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "netAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "taxReceipts" INTEGER NOT NULL DEFAULT 0,
    "receipts80G" INTEGER NOT NULL DEFAULT 0,
    "receiptsCSR" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FinancialDashboard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrafficAnalytics" (
    "id" SERIAL NOT NULL,
    "visitorsToday" INTEGER NOT NULL DEFAULT 0,
    "uniqueVisitors" INTEGER NOT NULL DEFAULT 0,
    "returningVisitors" INTEGER NOT NULL DEFAULT 0,
    "bounceRate" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "sessionDuration" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "organic" INTEGER NOT NULL DEFAULT 0,
    "googleAds" INTEGER NOT NULL DEFAULT 0,
    "facebook" INTEGER NOT NULL DEFAULT 0,
    "instagram" INTEGER NOT NULL DEFAULT 0,
    "whatsapp" INTEGER NOT NULL DEFAULT 0,
    "linkedin" INTEGER NOT NULL DEFAULT 0,
    "direct" INTEGER NOT NULL DEFAULT 0,
    "email" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TrafficAnalytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VolunteerDashboard" (
    "id" SERIAL NOT NULL,
    "activeVolunteers" INTEGER NOT NULL DEFAULT 0,
    "newVolunteers" INTEGER NOT NULL DEFAULT 0,
    "volunteerHours" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "eventsCompleted" INTEGER NOT NULL DEFAULT 0,
    "tasksPending" INTEGER NOT NULL DEFAULT 0,
    "volunteerRating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VolunteerDashboard_pkey" PRIMARY KEY ("id")
);
