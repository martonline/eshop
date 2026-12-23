import { Router } from "express";
import * as c from "../controllers/cart.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";

export const cartRoutes = Router();
cartRoutes.use(requireAuth);

cartRoutes.get("/", c.list);
cartRoutes.put("/:productId", c.set);
cartRoutes.delete("/:productId", c.remove);
