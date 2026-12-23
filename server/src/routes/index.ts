import { Router } from "express";
import { pool } from "../db/index.js";
import { productRoutes } from "./products.routes.js";
import { authRoutes } from "./auth.routes.js";
import { cartRoutes } from "./cart.routes.js";
import { orderRoutes } from "./orders.routes.js";

export const routes = Router();

routes.get("/health", async (_req, res) => {
  await pool.query("select 1");
  res.json({ status: "ok", db: "connected" });
});

routes.use("/products", productRoutes);
routes.use("/auth", authRoutes);
routes.use("/cart", cartRoutes);
routes.use("/orders", orderRoutes);
