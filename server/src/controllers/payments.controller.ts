import type { Request, Response } from "express";
import * as service from "../services/payments.service.js";
import { id } from "../validators/products.validator.js";

export async function pay(req: Request, res: Response) {
  const url = await service.createSession(id.parse(req.params.id), req.user!.userId);
  if (!url) return res.status(404).json({ error: "no pending order found" });
  res.json({ url });
}

export async function webhook(req: Request, res: Response) {
  try {
    await service.handleWebhook(req.body, String(req.headers["stripe-signature"]));
    res.json({ received: true });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: "webhook failed" });
  }
}
