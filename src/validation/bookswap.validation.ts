import { z } from "zod";

const requiredText = z.string().trim().min(1, "Must not be empty.");
const textList = z.array(requiredText);

const bookswapFields = z.object({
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

// PATCH: any subset of fields, unknown keys (including `id`) rejected, at least one field required
export const updateBookswapSchema = bookswapFields
	.partial()
	.strict()
	.refine((data) => Object.keys(data).length > 0, "Provide at least one field to update.");

export type UpdateBookswapInput = z.infer<typeof updateBookswapSchema>;
