import { z } from "zod";

import { AppError } from "./appError.js";

export function parseInput<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
	const result = schema.safeParse(input);
	if (!result.success) {
		const message = result.error.issues.map((issue) => issue.message).join(" ");
		throw new AppError(message, 400, z.flattenError(result.error));
	}
	return result.data;
}
