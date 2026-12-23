import { Router } from "express";
import * as c from "../controllers/products.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

export const productRoutes = Router();
const admin = [requireAuth, requireAdmin];

productRoutes.get("/", c.list);
productRoutes.post("/", admin, c.create);
productRoutes.patch("/:id", admin, c.update);
productRoutes.delete("/:id", admin, c.remove);
productRoutes.post("/:id/stock", admin, c.adjustStock);
