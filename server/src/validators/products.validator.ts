import { z } from "zod";

export const id = z.coerce.number().int().positive();

export const createProduct = z.object({
  name: z.string().trim().min(1),
  description: z.string().optional(),
  price_cents: z.number().int().min(0),
});

export const updateProduct = createProduct.partial()
  .refine((d) => Object.keys(d).length > 0, "nothing to update");

export const stockChange = z.object({
  change: z.number().int(),
  reason: z.string().trim().min(1),
});

export type NewProduct = z.infer<typeof createProduct>;
export type ProductChanges = z.infer<typeof updateProduct>;
