import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { users } from "../db/schema.js";

export async function register(email: string, password: string) {
  const password_hash = await bcrypt.hash(password, 12);
  const [user] = await db.insert(users).values({ email, password_hash })
    .onConflictDoNothing().returning({ id: users.id, email: users.email });
  return user;
}

export async function login(email: string, password: string) {
  const [user] = await db.select().from(users).where(eq(users.email, email));
  if (!user || !(await bcrypt.compare(password, user.password_hash))) return null;
  return jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: "1d" });
}
