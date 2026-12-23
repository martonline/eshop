import { Router } from "express";
import * as c from "../controllers/products.controller.js";

export const productRoutes = Router();

productRoutes.get("/", c.list);
productRoutes.post("/", c.create);
productRoutes.patch("/:id", c.update);
productRoutes.delete("/:id", c.remove);
productRoutes.post("/:id/stock", c.adjustStock);
