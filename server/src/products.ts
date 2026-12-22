import { Router } from "express";
import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "./db.js";
import { products as p, stockMovements } from "./schema.js";

export const products = Router();

products.get("/", async (_req, res) => {
  res.json(await db.select().from(p).where(eq(p.is_active, true)).orderBy(asc(p.id)));
});

products.post("/", async (req, res) => {
  const { name, description, price_cents } = req.body ?? {};
  if (!name || !Number.isInteger(price_cents) || price_cents < 0) {
    return res.status(400).json({ error: "name and price_cents are required" });
  }
  const [row] = await db.insert(p).values({ name, description, price_cents }).returning();
  res.status(201).json(row);
});

products.patch("/:id", async (req, res) => {
  const { name, description, price_cents } = req.body ?? {};
  if (name === undefined && description === undefined && price_cents === undefined) {
    return res.status(400).json({ error: "nothing to update" });
  }
  const [row] = await db.update(p).set({ name, description, price_cents })
    .where(eq(p.id, Number(req.params.id))).returning();
  if (!row) return res.status(404).json({ error: "not found" });
  res.json(row);
});

products.delete("/:id", async (req, res) => {
  await db.update(p).set({ is_active: false }).where(eq(p.id, Number(req.params.id)));
  res.status(204).end();
});

products.post("/:id/stock", async (req, res) => {
  const { change, reason } = req.body ?? {};
  if (!Number.isInteger(change) || !reason) {
    return res.status(400).json({ error: "change and reason are required" });
  }
  const id = Number(req.params.id);
  const row = await db.transaction(async (tx) => {
    const [updated] = await tx.update(p)
      .set({ stock: sql`${p.stock} + ${change}` })
      .where(and(eq(p.id, id), sql`${p.stock} + ${change} >= 0`))
      .returning();
    if (updated) await tx.insert(stockMovements).values({ product_id: id, change, reason });
    return updated;
  });
  if (!row) return res.status(400).json({ error: "product not found or not enough stock" });
  res.json(row);
});
