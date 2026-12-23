import { defineConfig } from "drizzle-kit";

process.loadEnvFile("../.env");

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    host: "localhost",
    port: 5433,
    user: "eshop",
    password: process.env.POSTGRES_PASSWORD!,
    database: "eshop",
    ssl: false,
  },
});
