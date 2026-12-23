import { Router } from "express";
import * as c from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/requireAuth.js";

export const authRoutes = Router();

authRoutes.post("/register", c.register);
authRoutes.post("/login", c.login);
authRoutes.post("/logout", c.logout);
authRoutes.get("/me", requireAuth, c.me);
