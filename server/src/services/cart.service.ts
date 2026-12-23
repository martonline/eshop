import { and, eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { cartItems as c, products as p } from "../db/schema.js";

export const list = (userId: number) =>
  db.select({ product_id: p.id, name: p.name, price_cents: p.price_cents, quantity: c.quantity })
    .from(c).innerJoin(p, eq(c.product_id, p.id))
    .where(eq(c.user_id, userId));

export async function set(userId: number, productId: number, quantity: number) {
  const [product] = await db.select().from(p).where(and(eq(p.id, productId), eq(p.is_active, true)));
  if (!product) return null;
  const [row] = await db.insert(c)
    .values({ user_id: userId, product_id: productId, quantity })
    .onConflictDoUpdate({ target: [c.user_id, c.product_id], set: { quantity } })
    .returning();
  return row;
}

export const remove = (userId: number, productId: number) =>
  db.delete(c).where(and(eq(c.user_id, userId), eq(c.product_id, productId)));
