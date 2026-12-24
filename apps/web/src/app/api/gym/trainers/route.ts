import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function GET() {
  try {
    const trainers = await prisma.gymTrainer.findMany({
      include: { members: true },
      orderBy: { createdAt: "desc" },
    });
    return json({ success: true, data: trainers });
  } catch (e: any) {
    return error(e.message || "Failed to fetch trainers", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.name || typeof body.name !== "string" || body.name.trim().length < 2) {
      return error("Trainer name is required", 400);
    }
    if (!body.role) {
      return error("Trainer role/specialization is required", 400);
    }

    const trainer = await prisma.gymTrainer.create({
      data: {
        name: body.name.trim(),
        role: body.role.trim(),
        phone: body.phone ? body.phone.trim() : null,
        exp: body.exp || "5+ yrs",
        cert: body.cert || "Certified Coach",
        avatar: body.avatar || "🏋️",
      },
    });

    return json({ success: true, data: trainer }, 201);
  } catch (e: any) {
    return error(e.message || "Failed to create trainer", 400);
  }
}
