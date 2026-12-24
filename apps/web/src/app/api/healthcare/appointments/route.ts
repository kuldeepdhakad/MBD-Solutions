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

    const appointments = await prisma.healthcareAppointment.findMany({
      where: { clinicId: clinic.id },
      include: {
        doctor: true,
        patient: true,
      },
      orderBy: { date: "desc" },
    });

    return json({ success: true, data: appointments });
  } catch (e: any) {
    return error(e.message || "Failed to fetch appointments", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { patientId, doctorId, date, timeSlot, symptoms, fee = 500, clinicEmail = "clinic@doctorcare.pro" } = body;

    if (!patientId || !timeSlot) {
      return error("Patient ID and appointment time slot are required", 400);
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

    let doc = doctorId ? await prisma.healthcareDoctor.findUnique({ where: { id: doctorId } }) : null;
    if (!doc) {
      doc = await prisma.healthcareDoctor.findFirst({ where: { clinicId: clinic.id } });
      if (!doc) {
        doc = await prisma.healthcareDoctor.create({
          data: {
            clinicId: clinic.id,
            name: "Dr. Rajesh Sharma",
            specialization: "General Physician",
            phone: "9876543210",
          },
        });
      }
    }

    const appointment = await prisma.healthcareAppointment.create({
      data: {
        clinicId: clinic.id,
        doctorId: doc.id,
        patientId,
        date: date ? new Date(date) : new Date(),
        timeSlot,
        symptoms: symptoms || null,
        fee: Number(fee),
        status: "CONFIRMED",
      },
      include: { doctor: true, patient: true },
    });

    return json({ success: true, data: appointment }, 201);
  } catch (e: any) {
    return error(e.message || "Appointment booking failed", 400);
  }
}
