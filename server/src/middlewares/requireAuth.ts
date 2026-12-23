import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import type { AuthUser } from "../types/auth.js";

export const requireAuth: RequestHandler = (req, res, next) => {
  try {
    req.user = jwt.verify(req.cookies.token, process.env.JWT_SECRET!) as AuthUser;
    next();
  } catch {
    res.status(401).json({ error: "please log in" });
  }
};
