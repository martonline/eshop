import type { Request, Response } from "express";
import * as service from "../services/orders.service.js";

export async function list(req: Request, res: Response) {
  res.json(await service.list(req.user!.userId));
}

export async function checkout(req: Request, res: Response) {
  try {
    res.status(201).json(await service.checkout(req.user!.userId));
  } catch (error) {
    if (!(error instanceof service.CheckoutError)) throw error;
    res.status(409).json({ error: error.message });
  }
}
