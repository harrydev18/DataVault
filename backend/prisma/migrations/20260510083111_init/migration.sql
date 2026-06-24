-- CreateTable
CREATE TABLE "User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "apiKey" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ScrapingJob" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'custom',
    "status" TEXT NOT NULL DEFAULT 'pending',
    "progress" INTEGER NOT NULL DEFAULT 0,
    "filtersConfig" TEXT NOT NULL DEFAULT '{}',
    "timeRangeType" TEXT NOT NULL DEFAULT 'days',
    "timeRangeValue" INTEGER NOT NULL DEFAULT 7,
    "scheduleType" TEXT NOT NULL DEFAULT 'one-time',
    "proxyType" TEXT NOT NULL DEFAULT 'none',
    "proxyCountry" TEXT NOT NULL DEFAULT 'us',
    "totalRowsExtracted" INTEGER NOT NULL DEFAULT 0,
    "lastRunAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ScrapingJob_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ScrapedData" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jobId" INTEGER NOT NULL,
    "rawData" TEXT NOT NULL,
    "sellerType" TEXT,
    "isDuplicate" BOOLEAN NOT NULL DEFAULT false,
    "qualityScore" INTEGER NOT NULL DEFAULT 100,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ScrapedData_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "ScrapingJob" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CleaningLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "jobId" INTEGER NOT NULL,
    "duplicatesRemoved" INTEGER NOT NULL DEFAULT 0,
    "incompleteRemoved" INTEGER NOT NULL DEFAULT 0,
    "totalRows" INTEGER NOT NULL,
    "appliedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "configuration" TEXT NOT NULL,
    CONSTRAINT "CleaningLog_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "ScrapingJob" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ApiLog" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER,
    "endpoint" TEXT NOT NULL,
    "method" TEXT NOT NULL,
    "statusCode" INTEGER NOT NULL,
    "responseTimeMs" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_apiKey_key" ON "User"("apiKey");

-- CreateIndex
CREATE INDEX "ScrapingJob_userId_idx" ON "ScrapingJob"("userId");

-- CreateIndex
CREATE INDEX "ScrapedData_jobId_idx" ON "ScrapedData"("jobId");

-- CreateIndex
CREATE INDEX "CleaningLog_jobId_idx" ON "CleaningLog"("jobId");
