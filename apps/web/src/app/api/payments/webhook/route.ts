import { NextRequest } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/db";
import { json, error } from "@/lib/api-helpers";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

    // Verify HMAC SHA256 signature if secret configured
    if (webhookSecret && signature) {
      const expectedSignature = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");

      if (expectedSignature !== signature) {
        return error("Invalid webhook HMAC signature", 400);
      }
    }

    const payload = JSON.parse(rawBody);
    const eventId = payload.event_id || payload.id || `evt_${Date.now()}`;
    const event = payload.event || "unknown";

    // Persistent Database-Backed Idempotency Guard in PostgreSQL
    try {
      await prisma.$transaction(async (tx) => {
        // Will throw unique constraint error (P2002) if eventId has already been recorded
        await tx.paymentWebhookEvent.create({
          data: {
            eventId,
            eventType: event,
            payload: payload as any,
          },
        });

        const paymentEntity = payload.payload?.payment?.entity;
        const notes = paymentEntity?.notes || {};

        if (event === "payment.captured" || event === "order.paid") {
          const amountPaid = (paymentEntity?.amount || 0) / 100;
          const projectCode = notes.projectCode;
          const memberId = notes.memberId;

          if (projectCode) {
            await tx.customProjectRequest.updateMany({
              where: { projectCode },
              data: {
                status: "PAYMENT_RECEIVED",
                advancePaid: amountPaid,
              },
            });
          }

          if (memberId) {
            await tx.gymMember.updateMany({
              where: { id: memberId },
              data: { feeStatus: "Paid" },
            });
          }
        }
      });
    } catch (e: any) {
      if (e?.code === "P2002" || e?.message?.includes("Unique constraint")) {
        return json({ success: true, message: "Duplicate event ignored" });
      }
      throw e;
    }

    return json({ success: true, message: "Webhook processed successfully" });
  } catch (e: any) {
    return error(e.message || "Webhook handling failed", 400);
  }
}
