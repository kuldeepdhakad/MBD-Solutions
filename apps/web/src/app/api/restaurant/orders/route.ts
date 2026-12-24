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

    const effectiveEmail = authUser
      ? (isAdmin && requestedEmail ? requestedEmail : authUser.email)
      : (requestedEmail || "foodhub@restaurant.pro");

    let restaurant = await prisma.restaurantProfile.findUnique({ where: { email: effectiveEmail } });
    if (!restaurant && !requestedEmail && !authUser) {
      restaurant = await prisma.restaurantProfile.findFirst();
    }

    if (!restaurant) return json({ success: true, data: [] });

    if (authUser && !isAdmin && restaurant.email !== authUser.email) {
      return error("Forbidden: Access restricted to authorized restaurant tenant", 403);
    }

    const orders = await prisma.restaurantOrder.findMany({
      where: { restaurantId: restaurant.id },
      orderBy: { createdAt: "desc" },
    });

    return json({ success: true, data: orders });
  } catch (e: any) {
    return error(e.message || "Failed to fetch restaurant orders", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, customerPhone, tableNumber, items, paymentMode = "Cash", restaurantEmail = "foodhub@restaurant.pro" } = body;

    if (!customerName || !Array.isArray(items) || items.length === 0) {
      return error("Customer name and order items are required", 400);
    }

    const authUser = await getUserFromRequest(req);
    const isAdmin = authUser && ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(authUser.role.name);
    const effectiveEmail = authUser
      ? (isAdmin && restaurantEmail ? restaurantEmail : authUser.email)
      : restaurantEmail;

    let restaurant = await prisma.restaurantProfile.findUnique({ where: { email: effectiveEmail } });
    if (!restaurant) {
      restaurant = await prisma.restaurantProfile.create({
        data: {
          name: "FoodHub Restaurant",
          ownerName: authUser?.name || "Priya Patel",
          email: effectiveEmail,
          phone: "9876543210",
        },
      });
    }

    const orderNumber = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalAmount = items.reduce((sum: number, it: any) => sum + Number(it.price || 0) * Number(it.qty || 1), 0);

    const order = await prisma.restaurantOrder.create({
      data: {
        orderNumber,
        restaurantId: restaurant.id,
        customerName: customerName.trim(),
        customerPhone: customerPhone ? customerPhone.trim() : null,
        tableNumber: tableNumber || null,
        items,
        totalAmount,
        status: "RECEIVED",
        paymentMode,
        paymentStatus: "PAID",
      },
    });

    return json({ success: true, data: order }, 201);
  } catch (e: any) {
    return error(e.message || "Order placement failed", 400);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) return error("Order ID and new status are required", 400);

    const existingOrder = await prisma.restaurantOrder.findUnique({
      where: { id },
      include: { restaurant: true },
    });
    if (!existingOrder) return error("Order not found", 404);

    const authUser = await getUserFromRequest(req);
    const isAdmin = authUser && ["SUPER_ADMIN", "ADMIN", "EDITOR"].includes(authUser.role.name);

    if (authUser && !isAdmin && existingOrder.restaurant.email !== authUser.email) {
      return error("Forbidden: Cannot modify orders for another restaurant tenant", 403);
    }

    const updated = await prisma.restaurantOrder.update({
      where: { id },
      data: { status },
    });

    return json({ success: true, data: updated });
  } catch (e: any) {
    return error(e.message || "Order status update failed", 400);
  }
}
