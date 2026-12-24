import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function GET() {
  try {
    const payments = await prisma.gymPayment.findMany({
      orderBy: { createdAt: "desc" },
    });
    return json({ success: true, data: payments });
  } catch (e: any) {
    return error(e.message || "Failed to fetch payments", 500);
  }
}

export async function POST(req: NextRequest) {
  let transactionRef: string | null = null;
  try {
    const body = await req.json();

    if (!body.memberId || !body.amount || body.amount <= 0) {
      return error("Valid member ID and payment amount are required", 400);
    }

    const member = await prisma.gymMember.findUnique({ where: { id: body.memberId } });
    if (!member) return error("Member not found", 404);

    transactionRef = body.transactionRef || body.idempotencyKey || null;

    // Database-backed Idempotency Check using unique transaction reference
    if (transactionRef) {
      const existingPayment = await prisma.gymPayment.findUnique({
        where: { transactionRef },
      });
      if (existingPayment) {
        return json({ success: true, data: existingPayment, duplicate: true }, 200);
      }
    } else {
      // Fallback 5-second duplicate guard ONLY when no transaction reference is supplied
      const recentDuplicate = await prisma.gymPayment.findFirst({
        where: {
          memberId: member.id,
          amount: Number(body.amount),
          type: body.type || "Plan Renewal",
          mode: body.mode || "UPI",
          transactionRef: null,
          createdAt: { gte: new Date(Date.now() - 5000) },
        },
      });

      if (recentDuplicate) {
        return json({ success: true, data: recentDuplicate, duplicate: true }, 200);
      }
    }

    const receiptNo = `REC-${Math.floor(1000 + Math.random() * 9000)}`;

    const paymentResult = await prisma.$transaction(async (tx) => {
      const payment = await tx.gymPayment.create({
        data: {
          receiptNo,
          memberId: member.id,
          memberName: member.name,
          amount: Number(body.amount),
          type: body.type || "Plan Renewal",
          mode: body.mode || "UPI",
          transactionRef: transactionRef || undefined,
        },
      });

      const extendMonths = parseInt(body.extendMonths || 0);
      let newExpiry = new Date(member.expiryDate);
      if (extendMonths > 0) {
        const baseDate = newExpiry > new Date() ? newExpiry : new Date();
        baseDate.setMonth(baseDate.getMonth() + extendMonths);
        newExpiry = baseDate;
      }

      await tx.gymMember.update({
        where: { id: member.id },
        data: {
          feeStatus: "Paid",
          expiryDate: newExpiry,
        },
      });

      return payment;
    });

    return json({ success: true, data: paymentResult }, 201);
  } catch (e: any) {
    if (e?.code === "P2002" && transactionRef) {
      const existing = await prisma.gymPayment.findUnique({ where: { transactionRef } });
      if (existing) {
        return json({ success: true, data: existing, duplicate: true }, 200);
      }
    }
    return error(e.message || "Payment processing failed", 400);
  }
}
