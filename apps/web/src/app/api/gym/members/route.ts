import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";
    const plan = searchParams.get("plan") || "ALL";

    let members = await prisma.gymMember.findMany({
      include: {
        trainer: true,
        payments: { orderBy: { createdAt: "desc" } },
        attendance: { orderBy: { createdAt: "desc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    const now = new Date();
    now.setHours(0, 0, 0, 0);

    members = members.filter((m) => {
      const exp = new Date(m.expiryDate);
      exp.setHours(0, 0, 0, 0);
      const diffDays = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

      const matchesSearch =
        !search ||
        m.name.toLowerCase().includes(search) ||
        m.code.toLowerCase().includes(search) ||
        m.phone.includes(search);

      const matchesPlan = plan === "ALL" || m.plan === plan;

      let matchesStatus = true;
      if (status === "ACTIVE") matchesStatus = diffDays >= 0;
      else if (status === "EXPIRING") matchesStatus = diffDays >= 0 && diffDays <= 7;
      else if (status === "EXPIRED") matchesStatus = diffDays < 0;
      else if (status === "PENDING") matchesStatus = m.feeStatus === "Pending";

      return matchesSearch && matchesPlan && matchesStatus;
    });

    return json({ success: true, data: members });
  } catch (e: any) {
    return error(e.message || "Failed to fetch gym members", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Server-side Input Validation
    if (!body.name || typeof body.name !== "string" || body.name.trim().length < 2) {
      return error("Valid member name is required (minimum 2 characters)", 400);
    }
    if (!body.phone || typeof body.phone !== "string" || body.phone.trim().length < 10) {
      return error("Valid 10-digit mobile number is required", 400);
    }
    if (!body.plan) {
      return error("Membership plan selection is required", 400);
    }

    const code = `FZ-${Math.floor(1000 + Math.random() * 9000)}`;
    const startDate = body.startDate ? new Date(body.startDate) : new Date();
    const expiryDate = body.expiryDate ? new Date(body.expiryDate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const result = await prisma.$transaction(async (tx) => {
      const member = await tx.gymMember.create({
        data: {
          code,
          name: body.name.trim(),
          phone: body.phone.trim(),
          email: body.email ? body.email.trim() : null,
          plan: body.plan,
          startDate,
          expiryDate,
          feeStatus: body.feeStatus || "Paid",
          goal: body.goal || "General Fitness",
          trainerId: body.trainerId || null,
        },
        include: { trainer: true },
      });

      if (body.feeStatus === "Paid") {
        const price = body.amount || (body.plan === "Annual Elite" ? 19999 : body.plan === "VIP" ? 2999 : body.plan === "Premium" ? 1999 : 999);
        await tx.gymPayment.create({
          data: {
            receiptNo: `REC-${Math.floor(1000 + Math.random() * 9000)}`,
            memberId: member.id,
            memberName: member.name,
            amount: Number(price),
            type: "New Membership",
            mode: body.paymentMode || "UPI",
          },
        });
      }

      return member;
    });

    return json({ success: true, data: result }, 201);
  } catch (e: any) {
    return error(e.message || "Failed to create member", 400);
  }
}
