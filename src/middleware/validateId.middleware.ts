import type { NextFunction, Request, Response } from "express";

import { bookswapIdSchema } from "../validation/bookswap.validation.js";
import { HttpError } from "./error.middleware.js";

export function validateId(_req: Request, _res: Response, next: NextFunction, id: string) {
	const result = bookswapIdSchema.safeParse(id);
	if (!result.success) {
		next(new HttpError(400, result.error.issues[0].message));
		return;
	}
	next();
}
