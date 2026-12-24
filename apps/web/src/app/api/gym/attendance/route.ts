import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function GET() {
  try {
    const attendance = await prisma.gymAttendance.findMany({
      orderBy: { createdAt: "desc" },
    });
    return json({ success: true, data: attendance });
  } catch (e: any) {
    return error(e.message || "Failed to fetch attendance logs", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.memberId) {
      return error("Member ID is required for check-in", 400);
    }

    const member = await prisma.gymMember.findUnique({ where: { id: body.memberId } });
    if (!member) return error("Member not found", 404);

    if (body.action === "checkout") {
      const activeLog = await prisma.gymAttendance.findFirst({
        where: { memberId: member.id, status: "Checked In" },
        orderBy: { createdAt: "desc" },
      });

      if (activeLog) {
        const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        const now = new Date();
        const start = new Date(activeLog.createdAt);
        const duration = Math.max(1, Math.round((now.getTime() - start.getTime()) / 60000));

        const updated = await prisma.gymAttendance.update({
          where: { id: activeLog.id },
          data: {
            checkOut: timeStr,
            duration,
            status: "Completed",
          },
        });
        return json({ success: true, data: updated });
      }
    }

    // Check In
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const log = await prisma.gymAttendance.create({
      data: {
        memberId: member.id,
        memberName: member.name,
        checkIn: timeStr,
        checkOut: "Active",
        status: "Checked In",
      },
    });

    return json({ success: true, data: log }, 201);
  } catch (e: any) {
    return error(e.message || "Attendance check-in failed", 400);
  }
}
