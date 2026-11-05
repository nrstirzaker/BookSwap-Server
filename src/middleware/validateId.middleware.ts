import type { NextFunction, Request, Response } from "express";

import { bookswapIdSchema } from "../validation/bookswap.validation.js";
import { AppError } from "../utils/appError.js";

export function validateId(_req: Request, _res: Response, next: NextFunction, id: string) {
	const result = bookswapIdSchema.safeParse(id);
	if (!result.success) {
		next(new AppError(result.error.issues[0].message, 400));
		return;
	}
	next();
}
