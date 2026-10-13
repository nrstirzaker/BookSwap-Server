import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";

import { parseInput } from "../utils/parseInput.js";

export function validateBody(schema: z.ZodType) {
	return (req: Request, _res: Response, next: NextFunction) => {
		req.body = parseInput(schema, req.body);
		next();
	};
}
