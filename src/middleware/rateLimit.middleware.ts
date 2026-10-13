import { rateLimit } from "express-rate-limit";

import { AppError } from "../utils/appError.js";

export const apiRateLimiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	limit: 100,
	standardHeaders: "draft-8",
	legacyHeaders: false,
	handler: (_req, _res, next) => next(new AppError("Too many requests, please try again later.", 429)),
});
