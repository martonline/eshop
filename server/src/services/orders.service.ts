import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { cartItems, orderItems, orders, products as p, stockMovements } from "../db/schema.js";

export class CheckoutError extends Error {}

export const list = (userId: number) =>
  db.select().from(orders).where(eq(orders.user_id, userId)).orderBy(desc(orders.id));

export const checkout = (userId: number) =>
  db.transaction(async (tx) => {
    // Deleting first locks these rows, so a double click can't order twice
    const items = await tx.delete(cartItems).where(eq(cartItems.user_id, userId)).returning();
    if (items.length === 0) throw new CheckoutError("cart is empty");
    items.sort((a, b) => a.product_id - b.product_id); // same lock order avoids deadlocks

    let total = 0;
    const lines: { product_id: number; quantity: number; price_cents: number }[] = [];

    for (const { product_id, quantity } of items) {
      const [product] = await tx.update(p)
        .set({ stock: sql`${p.stock} - ${quantity}` })
        .where(and(eq(p.id, product_id), eq(p.is_active, true), gte(p.stock, quantity)))
        .returning();
      if (!product) throw new CheckoutError(`not enough stock for product ${product_id}`);
      total += product.price_cents * quantity;
      lines.push({ product_id, quantity, price_cents: product.price_cents });
    }

    const [order] = await tx.insert(orders).values({ user_id: userId, total_cents: total }).returning();
    await tx.insert(orderItems).values(lines.map((l) => ({ ...l, order_id: order!.id })));
    await tx.insert(stockMovements).values(
      lines.map((l) => ({ product_id: l.product_id, change: -l.quantity, reason: `order ${order!.id}` }))
    );
    return order;
  });
