import { sql } from "drizzle-orm";
import { pgTable, serial, text, integer, boolean, timestamp, primaryKey, check } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial().primaryKey(),
  email: text().notNull().unique(),
  password_hash: text().notNull(),
  role: text({ enum: ["customer", "admin"] }).notNull().default("customer"),
});

export const products = pgTable("products", {
  id: serial().primaryKey(),
  name: text().notNull(),
  description: text().notNull().default(""),
  price_cents: integer().notNull(),
  stock: integer().notNull().default(0),
  is_active: boolean().notNull().default(true),
}, (t) => [check("stock_not_negative", sql`${t.stock} >= 0`)]);

export const cartItems = pgTable("cart_items", {
  user_id: integer().notNull().references(() => users.id),
  product_id: integer().notNull().references(() => products.id),
  quantity: integer().notNull(),
}, (t) => [primaryKey({ columns: [t.user_id, t.product_id] })]);

export const orders = pgTable("orders", {
  id: serial().primaryKey(),
  user_id: integer().notNull().references(() => users.id),
  total_cents: integer().notNull(),
  status: text().notNull().default("pending"),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  order_id: integer().notNull().references(() => orders.id),
  product_id: integer().notNull().references(() => products.id),
  quantity: integer().notNull(),
  price_cents: integer().notNull(),
}, (t) => [primaryKey({ columns: [t.order_id, t.product_id] })]);

export const stockMovements = pgTable("stock_movements", {
  id: serial().primaryKey(),
  product_id: integer().notNull().references(() => products.id),
  change: integer().notNull(),
  reason: text().notNull(),
  created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
});
