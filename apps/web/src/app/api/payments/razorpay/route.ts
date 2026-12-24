import { NextRequest } from "next/server";
import { json, error } from "@/lib/api-helpers";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = "INR", projectCode, memberId, description } = body;

    if (!amount || amount <= 0) {
      return error("Valid payment amount is required", 400);
    }

    const receipt = `ORDER_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_mbd_solutions";
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    let orderId = `order_${receipt}`;

    // If live credentials are available, create real Razorpay order
    if (keySecret && keyId !== "rzp_test_mbd_solutions") {
      try {
        const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
        const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            Authorization: `Basic ${authHeader}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: Math.round(amount * 100), // Amount in paise
            currency,
            receipt,
            notes: { projectCode, memberId, description },
          }),
        });
        if (rzpRes.ok) {
          const rzpData = await rzpRes.json();
          orderId = rzpData.id;
        }
      } catch {}
    }

    return json({
      success: true,
      data: {
        orderId,
        keyId,
        amount: Math.round(amount * 100),
        currency,
        receipt,
        projectCode,
        memberId,
      },
    });
  } catch (e: any) {
    return error(e.message || "Failed to initialize payment order", 400);
  }
}
