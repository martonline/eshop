import type { Request, Response } from "express";
import * as service from "../services/products.service.js";
import * as v from "../validators/products.validator.js";

export async function list(_req: Request, res: Response) {
  res.json(await service.list());
}

export async function create(req: Request, res: Response) {
  res.status(201).json(await service.create(v.createProduct.parse(req.body)));
}

export async function update(req: Request, res: Response) {
  const row = await service.update(v.id.parse(req.params.id), v.updateProduct.parse(req.body));
  if (!row) return res.status(404).json({ error: "not found" });
  res.json(row);
}

export async function remove(req: Request, res: Response) {
  const row = await service.remove(v.id.parse(req.params.id));
  if (!row) return res.status(404).json({ error: "not found" });
  res.status(204).end();
}

export async function adjustStock(req: Request, res: Response) {
  const { change, reason } = v.stockChange.parse(req.body);
  const row = await service.adjustStock(v.id.parse(req.params.id), change, reason);
  if (!row) return res.status(400).json({ error: "product not found or not enough stock" });
  res.json(row);
}
