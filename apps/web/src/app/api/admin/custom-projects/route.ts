import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";
import { getUserFromRequest } from "@/lib/auth-server";

export async function GET(req: NextRequest) {
  try {
    const user = await getUserFromRequest(req);
    if (!user || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(user.role.name)) {
      return error("Unauthorized access to admin project management", 401);
    }

    const projects = await prisma.customProjectRequest.findMany({
      include: {
        milestones: { orderBy: { sortOrder: "asc" } },
        deliverables: { orderBy: { createdAt: "desc" } },
        messages: { orderBy: { createdAt: "asc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    return json({ success: true, data: projects });
  } catch (e: any) {
    return error(e.message || "Failed to fetch admin custom projects", 500);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = await getUserFromRequest(req);
    if (!user || !["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(user.role.name)) {
      return error("Unauthorized access to admin project management", 401);
    }

    const body = await req.json();
    const { id, status, quotedPrice, advancePaid, assignedDev, adminNotes, milestoneId, milestoneStatus } = body;

    if (!id) return error("Project ID is required", 400);

    const existing = await prisma.customProjectRequest.findUnique({ where: { id } });
    if (!existing) return error("Project not found", 404);

    const updated = await prisma.customProjectRequest.update({
      where: { id },
      data: {
        status: status || existing.status,
        quotedPrice: quotedPrice !== undefined ? Number(quotedPrice) : existing.quotedPrice,
        advancePaid: advancePaid !== undefined ? Number(advancePaid) : existing.advancePaid,
        assignedDev: assignedDev !== undefined ? assignedDev : existing.assignedDev,
        adminNotes: adminNotes !== undefined ? adminNotes : existing.adminNotes,
      },
      include: {
        milestones: { orderBy: { sortOrder: "asc" } },
        deliverables: { orderBy: { createdAt: "desc" } },
      },
    });

    if (milestoneId && milestoneStatus) {
      await prisma.customProjectMilestone.update({
        where: { id: milestoneId },
        data: { status: milestoneStatus },
      });
    }

    return json({ success: true, data: updated });
  } catch (e: any) {
    return error(e.message || "Failed to update project status", 400);
  }
}
