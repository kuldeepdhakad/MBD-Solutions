import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";
import { getUserFromRequest } from "@/lib/auth-server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const requestedEmail = searchParams.get("email")?.toLowerCase().trim();

    const authUser = await getUserFromRequest(req);
    const isAdmin = authUser && ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(authUser.role.name);

    let whereClause: any = {};

    if (authUser) {
      if (isAdmin && requestedEmail) {
        whereClause = { clientEmail: requestedEmail };
      } else if (isAdmin) {
        whereClause = {};
      } else {
        // Enforce session ownership
        whereClause = {
          OR: [
            { userId: authUser.id },
            { clientEmail: authUser.email },
          ],
        };
      }
    } else if (requestedEmail) {
      return error("Authentication required to view custom project records", 401);
    } else {
      return json({ success: true, data: [] });
    }

    const projects = await prisma.customProjectRequest.findMany({
      where: whereClause,
      include: {
        milestones: { orderBy: { sortOrder: "asc" } },
        deliverables: { orderBy: { createdAt: "desc" } },
        messages: { orderBy: { createdAt: "asc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    return json({ success: true, data: projects });
  } catch (e: any) {
    return error(e.message || "Failed to fetch user projects", 500);
  }
}
