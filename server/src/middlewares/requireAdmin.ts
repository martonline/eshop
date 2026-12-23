import type { RequestHandler } from "express";

export const requireAdmin: RequestHandler = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "admin only" });
  next();
};
