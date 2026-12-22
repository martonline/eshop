import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

export const pool = new pg.Pool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5433),
  user: "eshop",
  password: process.env.POSTGRES_PASSWORD,
  database: "eshop",
});

export const db = drizzle({ client: pool });
