import { randomUUID } from "node:crypto";

import type { Request, Response } from "express";
import { pinoHttp } from "pino-http";

import { logger } from "../utils/logger.js";

// Reuse a caller's request id only if it is safe to log and echo back
const REQUEST_ID_PATTERN = /^[\w-]{1,128}$/;

export const requestLogger = pinoHttp<Request, Response>({
	logger,
	quietReqLogger: true,
	genReqId: (req, res) => {
		const incoming = req.get("x-request-id");
		const id = incoming && REQUEST_ID_PATTERN.test(incoming) ? incoming : randomUUID();
		res.setHeader("X-Request-Id", id);
		return id;
	},
	customLogLevel: (_req, res, err) => {
		if (err || res.statusCode >= 500) return "error";
		if (res.statusCode >= 400) return "warn";
		return "info";
	},
	// originalUrl: routers strip their mount path from req.url
	customSuccessMessage: (req, res, ms) => {
		const line = `${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`;
		return res.locals.errorMessage ? `${line} - ${res.locals.errorMessage}` : line;
	},
	customErrorMessage: (req, res, err) => `${req.method} ${req.originalUrl} ${res.statusCode} - ${err.message}`,
	serializers: {
		req: (req) => ({
			method: req.method,
			url: req.url,
			userAgent: req.headers["user-agent"],
			remoteAddress: (req.raw as Request).ip,
		}),
		res: (res) => ({ statusCode: res.statusCode }),
	},
});
