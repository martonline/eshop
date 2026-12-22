import express from "express";
import pg from "pg";

const app = express();
const pool = new pg.Pool({
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5433),
  user: "eshop",
  password: process.env.POSTGRES_PASSWORD,
  database: "eshop",
});

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("select 1");
    res.json({ status: "ok", db: "connected" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error" });
  }
});

app.listen(3000, () => console.log("API on http://localhost:3000"));
