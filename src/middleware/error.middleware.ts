import type { NextFunction, Request, Response } from "express";

import { AppError } from "../utils/appError.js";

export function notFound(req: Request, _res: Response, next: NextFunction) {
	next(new AppError(`Route ${req.method} ${req.originalUrl} not found.`, 404));
}

function resolveError(err: unknown): { statusCode: number; message: string; details?: unknown } {
	if (err instanceof AppError) return err;

	// express.json() errors (bad JSON, body too large) carry a 4xx `status`
	if (err instanceof Error && "status" in err && typeof err.status === "number" && err.status >= 400 && err.status < 500) {
		const isJsonParseError = "type" in err && err.type === "entity.parse.failed";
		return { statusCode: err.status, message: isJsonParseError ? "Invalid JSON body." : err.message };
	}

	return { statusCode: 500, message: err instanceof Error ? err.message : String(err) };
}

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
	if (res.headersSent) {
		next(err);
		return;
	}

	const isProduction = req.app.get("env") === "production";
	const { statusCode, message, details } = resolveError(err);

	if (statusCode >= 500) console.error(err);

	res.status(statusCode).json({
		status: statusCode < 500 ? "fail" : "error",
		message: statusCode >= 500 && isProduction ? "Internal server error." : message,
		...(!isProduction && details !== undefined ? { details } : {}),
		...(!isProduction && err instanceof Error ? { stack: err.stack } : {}),
	});
}
