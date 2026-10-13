import type { NextFunction, Request, Response } from "express";

import { HttpError } from "./error.middleware.js";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function validateId(_req: Request, _res: Response, next: NextFunction, id: string) {
	if (!UUID_REGEX.test(id)) {
		next(new HttpError(400, "Invalid bookswap id."));
		return;
	}
	next();
}
