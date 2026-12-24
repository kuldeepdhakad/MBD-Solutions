import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";
import { getUserFromRequest } from "@/lib/auth-server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server Validation
    if (!body.title || typeof body.title !== "string" || body.title.trim().length < 3) {
      return error("Valid project title is required (minimum 3 characters)", 400);
    }
    if (!body.clientName || typeof body.clientName !== "string" || body.clientName.trim().length < 2) {
      return error("Valid client name is required", 400);
    }
    if (!body.clientEmail || !body.clientEmail.includes("@")) {
      return error("Valid email address is required", 400);
    }
    if (!body.clientPhone || body.clientPhone.trim().length < 10) {
      return error("Valid 10-digit mobile number is required", 400);
    }

    const authUser = await getUserFromRequest(req);
    const userId = authUser ? authUser.id : null;

    const codeNum = Math.floor(1000 + Math.random() * 9000);
    const projectCode = `PRJ-${new Date().getFullYear()}-${codeNum}`;

    const projectRequest = await prisma.$transaction(async (tx) => {
      const prj = await tx.customProjectRequest.create({
        data: {
          projectCode,
          projectType: body.projectType || "Custom Software",
          title: body.title.trim(),
          userId,
          clientName: body.clientName.trim(),
          clientEmail: body.clientEmail.trim().toLowerCase(),
          clientPhone: body.clientPhone.trim(),
          companyName: body.companyName ? body.companyName.trim() : null,
          selectedModules: body.selectedModules || [],
          customRequirements: body.customRequirements ? body.customRequirements.trim() : null,
          referenceUrls: body.referenceUrls ? body.referenceUrls.trim() : null,
          estimatedPrice: Number(body.estimatedPrice || 9999),
          quotedPrice: Number(body.estimatedPrice || 9999),
          estimatedDays: Number(body.estimatedDays || 14),
          status: "SUBMITTED",
        },
      });

      // Create default project milestones
      const milestones = [
        { title: "Requirements & Scope Finalization", description: "Audit requirements and approve technical architecture", sortOrder: 1 },
        { title: "UI/UX Mockups & Prototype", description: "Design wireframes and clickable design prototype", sortOrder: 2 },
        { title: "Core Architecture & Module Build", description: "Develop selected modules and database schemas", sortOrder: 3 },
        { title: "Integration & QA Testing", description: "Perform end-to-end workflow testing and security audit", sortOrder: 4 },
        { title: "Client Review & Final Deployment", description: "Deploy project to production and handover documentation", sortOrder: 5 },
      ];

      for (const m of milestones) {
        await tx.customProjectMilestone.create({
          data: {
            projectId: prj.id,
            title: m.title,
            description: m.description,
            sortOrder: m.sortOrder,
            status: m.sortOrder === 1 ? "IN_PROGRESS" : "PENDING",
          },
        });
      }

      // Record initial customer message
      await tx.customProjectMessage.create({
        data: {
          projectId: prj.id,
          senderName: body.clientName.trim(),
          senderRole: "CLIENT",
          message: `Project requirement submitted: ${body.title}. Estimated quotation: ₹${Number(body.estimatedPrice || 9999).toLocaleString()}`,
        },
      });

      return prj;
    });

    return json(
      {
        success: true,
        message: "Project requirement submitted successfully!",
        data: projectRequest,
      },
      201
    );
  } catch (e: any) {
    return error(e.message || "Failed to submit custom project", 400);
  }
}
