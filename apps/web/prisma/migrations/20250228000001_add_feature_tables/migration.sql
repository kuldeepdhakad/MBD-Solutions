-- Separate migration for healthcare, restaurant, and webhook feature tables
CREATE TABLE IF NOT EXISTS "HealthcareClinic" (
    "id" TEXT NOT NULL,
    "clinicName" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address" TEXT,
    "city" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "HealthcareClinic_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "HealthcareClinic_email_key" ON "HealthcareClinic"("email");

CREATE TABLE IF NOT EXISTS "HealthcareDoctor" (
    "id" TEXT NOT NULL,
    "clinicId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "specialization" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "availability" TEXT NOT NULL DEFAULT 'Mon-Sat 10:00 AM - 05:00 PM',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "HealthcareDoctor_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "HealthcareDoctor_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "HealthcareClinic"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "HealthcarePatient" (
    "id" TEXT NOT NULL,
    "clinicId" TEXT NOT NULL,
    "patientCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "address" TEXT,
    "medicalHistory" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "HealthcarePatient_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "HealthcarePatient_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "HealthcareClinic"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "HealthcarePatient_patientCode_key" ON "HealthcarePatient"("patientCode");
CREATE INDEX IF NOT EXISTS "HealthcarePatient_clinicId_idx" ON "HealthcarePatient"("clinicId");
CREATE INDEX IF NOT EXISTS "HealthcarePatient_patientCode_idx" ON "HealthcarePatient"("patientCode");

CREATE TABLE IF NOT EXISTS "HealthcareAppointment" (
    "id" TEXT NOT NULL,
    "clinicId" TEXT NOT NULL,
    "doctorId" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "timeSlot" TEXT NOT NULL,
    "symptoms" TEXT,
    "status" TEXT NOT NULL DEFAULT 'CONFIRMED',
    "fee" DOUBLE PRECISION NOT NULL DEFAULT 500,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "HealthcareAppointment_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "HealthcareAppointment_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "HealthcareClinic"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HealthcareAppointment_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "HealthcareDoctor"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HealthcareAppointment_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "HealthcarePatient"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "HealthcareAppointment_clinicId_idx" ON "HealthcareAppointment"("clinicId");

CREATE TABLE IF NOT EXISTS "HealthcarePrescription" (
    "id" TEXT NOT NULL,
    "clinicId" TEXT NOT NULL,
    "doctorId" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "diagnosis" TEXT NOT NULL,
    "medicines" JSONB NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "HealthcarePrescription_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "HealthcarePrescription_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "HealthcareClinic"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HealthcarePrescription_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "HealthcareDoctor"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HealthcarePrescription_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "HealthcarePatient"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "HealthcarePrescription_clinicId_idx" ON "HealthcarePrescription"("clinicId");

CREATE TABLE IF NOT EXISTS "RestaurantProfile" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address" TEXT,
    "city" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "RestaurantProfile_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "RestaurantProfile_email_key" ON "RestaurantProfile"("email");

CREATE TABLE IF NOT EXISTS "RestaurantCategory" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RestaurantCategory_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RestaurantCategory_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "RestaurantProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "RestaurantMenuItem" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "categoryId" TEXT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "isVeg" BOOLEAN NOT NULL DEFAULT true,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RestaurantMenuItem_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RestaurantMenuItem_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "RestaurantProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "RestaurantMenuItem_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "RestaurantCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE INDEX IF NOT EXISTS "RestaurantMenuItem_restaurantId_idx" ON "RestaurantMenuItem"("restaurantId");

CREATE TABLE IF NOT EXISTS "RestaurantTable" (
    "id" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "tableNumber" TEXT NOT NULL,
    "capacity" INTEGER NOT NULL DEFAULT 4,
    "status" TEXT NOT NULL DEFAULT 'AVAILABLE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RestaurantTable_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RestaurantTable_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "RestaurantProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "RestaurantOrder" (
    "id" TEXT NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "restaurantId" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "customerPhone" TEXT,
    "tableNumber" TEXT,
    "items" JSONB NOT NULL,
    "totalAmount" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'RECEIVED',
    "paymentMode" TEXT NOT NULL DEFAULT 'Cash',
    "paymentStatus" TEXT NOT NULL DEFAULT 'PAID',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "RestaurantOrder_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "RestaurantOrder_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "RestaurantProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX IF NOT EXISTS "RestaurantOrder_orderNumber_key" ON "RestaurantOrder"("orderNumber");
CREATE INDEX IF NOT EXISTS "RestaurantOrder_restaurantId_idx" ON "RestaurantOrder"("restaurantId");

CREATE TABLE IF NOT EXISTS "PaymentWebhookEvent" (
    "id" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "eventType" TEXT NOT NULL,
    "payload" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PaymentWebhookEvent_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "PaymentWebhookEvent_eventId_key" ON "PaymentWebhookEvent"("eventId");
CREATE INDEX IF NOT EXISTS "PaymentWebhookEvent_eventId_idx" ON "PaymentWebhookEvent"("eventId");
