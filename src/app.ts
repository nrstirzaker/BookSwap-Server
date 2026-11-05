import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler, notFound } from "./middleware/error.middleware.js";
import { apiRateLimiter } from "./middleware/rateLimit.middleware.js";
import { requestLogger } from "./middleware/requestLogger.middleware.js";
import bookswapRoutes from "./routes/bookswap.routes.js";

const app = express();

// Number of reverse proxies in front of the app, so req.ip (used by the rate limiter) is the real client
app.set("trust proxy", Number(process.env.TRUST_PROXY) || 0);

app.use(requestLogger);
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim()) ?? false }));
app.use("/api", apiRateLimiter);
app.use(express.json({ limit: "10kb" }));

app.use("/api/v1/bookswaps", bookswapRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
