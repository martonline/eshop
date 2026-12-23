import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) return res.status(400).json({ error: err.issues });
  if (err.status === 400) return res.status(400).json({ error: "invalid request" });
  console.error(err);
  res.status(500).json({ error: "server error" });
};
