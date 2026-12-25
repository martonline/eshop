import { Router } from "express";
import * as c from "../controllers/orders.controller.js";
import { pay } from "../controllers/payments.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";

export const orderRoutes = Router();
orderRoutes.use(requireAuth);

orderRoutes.get("/", c.list);
orderRoutes.post("/", c.checkout);
orderRoutes.post("/:id/pay", pay);
