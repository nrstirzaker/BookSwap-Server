import type { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
	constructor(
		public status: number,
		message: string,
		public details?: unknown,
	) {
		super(message);
		this.name = "HttpError";
	}
}

export function notFound(req: Request, res: Response) {
	res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
}

export function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
	// Response already started: let Express's default handler close the connection
	if (res.headersSent) {
		next(err);
		return;
	}

	if (err instanceof HttpError) {
		res.status(err.status).json({ error: err.message, ...(err.details ? { details: err.details } : {}) });
		return;
	}

	// Malformed JSON body from express.json()
	if (err instanceof SyntaxError && "body" in err) {
		res.status(400).json({ error: "Invalid JSON body." });
		return;
	}

	console.error(err);
	res.status(500).json({ error: "Internal server error." });
}
