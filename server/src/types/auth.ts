import type { users } from "../db/schema.js";

export type Role = typeof users.$inferSelect["role"]; // "customer" | "admin"

export interface AuthUser {
  userId: number;
  role: Role;
}
