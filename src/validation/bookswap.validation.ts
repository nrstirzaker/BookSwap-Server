import { z } from "zod";

const requiredText = z.string().trim().min(1, "Must not be empty.");
const textList = z.array(requiredText);

export const bookswapIdSchema = z.uuid("Invalid bookswap id.");

// strictObject: unknown keys (including `id`) are rejected
const bookswapFields = z.strictObject({
	imageURL: requiredText,
	nameOfEstablishment: requiredText,
	what3Words: z
		.string()
		.trim()
		.regex(/^\/\/\/[a-z]+\.[a-z]+\.[a-z]+$/i, "Must look like ///word.word.word."),
	address: requiredText,
	description: requiredText,
	bookTypes: textList,
	directionNotes: z.string().trim().nullable(),
	accessibility: textList,
	openingHours: textList,
});

// PATCH: any subset of fields, at least one required
export const updateBookswapSchema = bookswapFields
	.partial()
	.refine((data) => Object.keys(data).length > 0, "Provide at least one field to update.");

export type UpdateBookswapInput = z.infer<typeof updateBookswapSchema>;
