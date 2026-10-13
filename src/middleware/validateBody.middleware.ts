import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";

import { HttpError } from "./error.middleware.js";

// req.body is untrusted and is undefined when no body is sent (Express 5), so parse it before use
export function validateBody(schema: ZodType) {
	return (req: Request, _res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.body);
		if (!result.success) {
			const details = result.error.issues.map((issue) => ({
				field: issue.path.join(".") || null,
				message: issue.message,
			}));
			next(new HttpError(400, "Invalid request body.", details));
			return;
		}
		req.body = result.data;
		next();
	};
}
