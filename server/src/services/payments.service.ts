import Stripe from "stripe";
import { and, eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { orders } from "../db/schema.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const appUrl = process.env.APP_URL ?? "http://localhost:8080";

export async function createSession(orderId: number, userId: number) {
  const [order] = await db.select().from(orders).where(
    and(eq(orders.id, orderId), eq(orders.user_id, userId), eq(orders.status, "pending"))
  );
  if (!order) return null;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{
      quantity: 1,
      price_data: { currency: "cad", unit_amount: order.total_cents, product_data: { name: `Order #${order.id}` } },
    }],
    metadata: { order_id: String(order.id) },
    success_url: `${appUrl}/orders`,
    cancel_url: `${appUrl}/orders`,
  });
  return session.url;
}

export async function handleWebhook(body: Buffer, signature: string) {
  const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  if (event.type === "checkout.session.completed" && event.data.object.payment_status === "paid") {
    await db.update(orders).set({ status: "paid" }).where(
      and(eq(orders.id, Number(event.data.object.metadata?.order_id)), eq(orders.status, "pending"))
    );
  }
}
