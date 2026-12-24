import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

type Params = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body = await req.json();

    const existing = await prisma.gymMember.findUnique({ where: { id } });
    if (!existing) return error("Member not found", 404);

    const updated = await prisma.gymMember.update({
      where: { id },
      data: {
        name: body.name ? body.name.trim() : existing.name,
        phone: body.phone ? body.phone.trim() : existing.phone,
        email: body.email !== undefined ? body.email : existing.email,
        plan: body.plan || existing.plan,
        startDate: body.startDate ? new Date(body.startDate) : existing.startDate,
        expiryDate: body.expiryDate ? new Date(body.expiryDate) : existing.expiryDate,
        feeStatus: body.feeStatus || existing.feeStatus,
        trainerId: body.trainerId !== undefined ? body.trainerId : existing.trainerId,
      },
      include: { trainer: true },
    });

    return json({ success: true, data: updated });
  } catch (e: any) {
    return error(e.message || "Update failed", 400);
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    await prisma.gymMember.delete({ where: { id } });
    return json({ success: true, message: "Member deleted successfully" });
  } catch (e: any) {
    return error(e.message || "Delete failed", 400);
  }
}
