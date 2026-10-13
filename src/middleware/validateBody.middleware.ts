import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

import { HttpError } from "./error.middleware.js";

// req.body is untrusted and is undefined when no body is sent (Express 5), so parse it before use
export function validateBody(schema: z.ZodType) {
	return (req: Request, _res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.body);
		if (!result.success) {
			next(new HttpError(400, "Invalid request body.", z.flattenError(result.error)));
			return;
		}
		req.body = result.data;
		next();
	};
}
