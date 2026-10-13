import cors from "cors";
import express, { type Request, type Response } from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";

import { errorHandler, notFound } from "./middleware/error.middleware.js";
import { apiRateLimiter } from "./middleware/rateLimit.middleware.js";
import bookswapRoutes from "./routes/bookswap.routes.js";
import { logger } from "./utils/logger.js";

const app = express();

app.use(
	pinoHttp<Request, Response>({
		logger,
		customLogLevel: (_req, res, err) => {
			if (err || res.statusCode >= 500) return "error";
			if (res.statusCode >= 400) return "warn";
			return "info";
		},
		// originalUrl: routers strip their mount path from req.url
		customSuccessMessage: (req, res, ms) => `${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`,
		customErrorMessage: (req, res, err) => `${req.method} ${req.originalUrl} ${res.statusCode} - ${err.message}`,
		serializers: {
			req: (req) => ({ id: req.id, method: req.method, url: req.url }),
			res: (res) => ({ statusCode: res.statusCode }),
		},
	}),
);

// Number of reverse proxies in front of the app, so req.ip (used by the rate limiter) is the real client
app.set("trust proxy", Number(process.env.TRUST_PROXY) || 0);

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",").map((origin) => origin.trim()) ?? false }));
app.use("/api", apiRateLimiter);
app.use(express.json({ limit: "10kb" }));

app.use("/api/v1/bookswaps", bookswapRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
