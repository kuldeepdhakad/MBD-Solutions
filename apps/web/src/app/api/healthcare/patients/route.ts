import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";
import { getUserFromRequest } from "@/lib/auth-server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const requestedClinicEmail = searchParams.get("clinicEmail")?.toLowerCase().trim();

    const authUser = await getUserFromRequest(req);
    const isAdmin = authUser && ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(authUser.role.name);

    const effectiveClinicEmail = authUser
      ? (isAdmin && requestedClinicEmail ? requestedClinicEmail : authUser.email)
      : (requestedClinicEmail || "clinic@doctorcare.pro");

    let clinic = await prisma.healthcareClinic.findUnique({ where: { email: effectiveClinicEmail } });
    if (!clinic && !requestedClinicEmail && !authUser) {
      clinic = await prisma.healthcareClinic.findFirst();
    }

    if (!clinic) return json({ success: true, data: [] });

    if (authUser && !isAdmin && clinic.email !== authUser.email) {
      return error("Forbidden: Access restricted to authorized clinic tenant", 403);
    }

    const patients = await prisma.healthcarePatient.findMany({
      where: { clinicId: clinic.id },
      include: {
        appointments: { orderBy: { createdAt: "desc" } },
        prescriptions: { orderBy: { createdAt: "desc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    return json({ success: true, data: patients });
  } catch (e: any) {
    return error(e.message || "Failed to fetch healthcare patients", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, age, gender, phone, email, clinicEmail = "clinic@doctorcare.pro", medicalHistory } = body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return error("Valid patient name is required", 400);
    }
    if (!phone || phone.trim().length < 10) {
      return error("Valid 10-digit phone number is required", 400);
    }

    const authUser = await getUserFromRequest(req);
    const isAdmin = authUser && ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(authUser.role.name);
    const effectiveClinicEmail = authUser
      ? (isAdmin && clinicEmail ? clinicEmail : authUser.email)
      : clinicEmail;

    let clinic = await prisma.healthcareClinic.findUnique({ where: { email: effectiveClinicEmail } });
    if (!clinic) {
      clinic = await prisma.healthcareClinic.create({
        data: {
          clinicName: "City Care Clinic",
          ownerName: authUser?.name || "Dr. Rajesh Sharma",
          email: effectiveClinicEmail,
          phone: "9876543210",
        },
      });
    }

    const patientCode = `PAT-${Math.floor(1000 + Math.random() * 9000)}`;

    const patient = await prisma.healthcarePatient.create({
      data: {
        clinicId: clinic.id,
        patientCode,
        name: name.trim(),
        age: Number(age || 30),
        gender: gender || "Male",
        phone: phone.trim(),
        email: email ? email.trim() : null,
        medicalHistory: medicalHistory || null,
      },
    });

    return json({ success: true, data: patient }, 201);
  } catch (e: any) {
    return error(e.message || "Failed to register patient", 400);
  }
}
