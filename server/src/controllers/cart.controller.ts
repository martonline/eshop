import type { Request, Response } from "express";
import * as service from "../services/cart.service.js";
import { quantity } from "../validators/cart.validator.js";
import { id } from "../validators/products.validator.js";

export async function list(req: Request, res: Response) {
  res.json(await service.list(req.user!.userId));
}

export async function set(req: Request, res: Response) {
  const body = quantity.parse(req.body);
  const row = await service.set(req.user!.userId, id.parse(req.params.productId), body.quantity);
  if (!row) return res.status(404).json({ error: "product not found" });
  res.json(row);
}

export async function remove(req: Request, res: Response) {
  await service.remove(req.user!.userId, id.parse(req.params.productId));
  res.status(204).end();
}
