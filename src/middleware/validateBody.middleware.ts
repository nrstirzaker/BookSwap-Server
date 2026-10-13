import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

import { AppError } from "../utils/appError.js";

// req.body is untrusted and is undefined when no body is sent (Express 5), so parse it before use
export function validateBody(schema: z.ZodType) {
	return (req: Request, _res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.body);
		if (!result.success) {
			// Each custom message is a full sentence, so join them into one readable message
			const message = result.error.issues.map((issue) => issue.message).join(" ");
			next(new AppError(message, 400, z.flattenError(result.error)));
			return;
		}
		req.body = result.data;
		next();
	};
}
