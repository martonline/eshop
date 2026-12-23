import { z } from "zod";

export const quantity = z.object({ quantity: z.number().int().min(1).max(99) });
