import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { products as p, stockMovements } from "../db/schema.js";
import type { NewProduct, ProductChanges } from "../validators/products.validator.js";

export const list = () =>
  db.select().from(p).where(eq(p.is_active, true)).orderBy(asc(p.id));

export async function create(data: NewProduct) {
  const [row] = await db.insert(p).values(data).returning();
  return row;
}

export async function update(id: number, data: ProductChanges) {
  const [row] = await db.update(p).set(data).where(eq(p.id, id)).returning();
  return row;
}

export async function remove(id: number) {
  const [row] = await db.update(p).set({ is_active: false }).where(eq(p.id, id)).returning();
  return row;
}

export function adjustStock(id: number, change: number, reason: string) {
  return db.transaction(async (tx) => {
    const [row] = await tx.update(p)
      .set({ stock: sql`${p.stock} + ${change}` })
      .where(and(eq(p.id, id), sql`${p.stock} + ${change} >= 0`))
      .returning();
    if (row) await tx.insert(stockMovements).values({ product_id: id, change, reason });
    return row;
  });
}
