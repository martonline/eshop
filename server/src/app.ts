import express from "express";
import cookieParser from "cookie-parser";
import { routes } from "./routes/index.js";
import { webhook } from "./controllers/payments.controller.js";
import { errorHandler } from "./middlewares/errorHandler.js";

export const app = express();
// Must come before express.json(): Stripe needs the raw body to verify the signature
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), webhook);
app.use(express.json());
app.use(cookieParser());
app.use("/api", routes);
app.use(errorHandler);
