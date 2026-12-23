import { Router } from "express";
import { pool } from "../db/index.js";
import { productRoutes } from "./products.routes.js";

export const routes = Router();

routes.get("/health", async (_req, res) => {
  await pool.query("select 1");
  res.json({ status: "ok", db: "connected" });
});
routes.use("/products", productRoutes);
