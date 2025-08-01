-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."EventInformation" (
    "idEvent" TEXT NOT NULL,
    "emailId" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "booked" BOOLEAN DEFAULT false,

    CONSTRAINT "EventInformation_pkey" PRIMARY KEY ("idEvent")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- AddForeignKey
ALTER TABLE "public"."EventInformation" ADD CONSTRAINT "EventInformation_emailId_fkey" FOREIGN KEY ("emailId") REFERENCES "public"."User"("email") ON DELETE CASCADE ON UPDATE CASCADE;
