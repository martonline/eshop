export const env = {
  port: Number(process.env.PORT ?? 3000),
  db: {
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 5433),
    user: "eshop",
    password: process.env.POSTGRES_PASSWORD,
    database: "eshop",
  },
};
