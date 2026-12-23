import type { Request, Response } from "express";
import * as service from "../services/auth.service.js";
import { credentials } from "../validators/auth.validator.js";

const cookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

export async function register(req: Request, res: Response) {
  const { email, password } = credentials.parse(req.body);
  const user = await service.register(email, password);
  if (!user) return res.status(409).json({ error: "email already registered" });
  res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const { email, password } = credentials.parse(req.body);
  const token = await service.login(email, password);
  if (!token) return res.status(401).json({ error: "wrong email or password" });
  res.cookie("token", token, { ...cookie, maxAge: 86_400_000 }).json({ ok: true });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token", cookie).status(204).end();
}

export function me(req: Request, res: Response) {
  res.json(req.user);
}
