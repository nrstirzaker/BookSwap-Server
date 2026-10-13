import { z } from "zod";

function describeType(value: unknown): string {
	if (value === null) return "null";
	if (Array.isArray(value)) return "array";
	return typeof value;
}

function typeError(field: string, expected: string) {
	return (iss: z.core.$ZodRawIssue) => {
		if (iss.code !== "invalid_type") return undefined;
		if (iss.input === undefined) return `${field} is required.`;
		return `${field} must be ${expected}, but received ${describeType(iss.input)}.`;
	};
}

function text(field: string) {
	return z
		.string({ error: typeError(field, "a string") })
		.trim()
		.min(1, `${field} must not be empty.`);
}

function textList(field: string) {
	const item = z
		.string({ error: typeError(`Each ${field} item`, "a string") })
		.trim()
		.min(1, `${field} items must not be empty.`);
	return z.array(item, { error: typeError(field, "an array of strings") });
}

export const bookswapIdSchema = z.uuid("Invalid bookswap id.");

export const MAX_PAGE_SIZE = 100;

// The schema-level message also covers the int/min/max checks
export const listBookswapsQuerySchema = z.object({
	limit: z.coerce
		.number({ error: `limit must be a whole number between 1 and ${MAX_PAGE_SIZE}.` })
		.int()
		.min(1)
		.max(MAX_PAGE_SIZE)
		.default(20),
	offset: z.coerce
		.number({ error: "offset must be a whole number of 0 or more." })
		.int()
		.min(0)
		.default(0),
});

const bookswapShape = {
	imageURL: text("imageURL"),
	nameOfEstablishment: text("nameOfEstablishment"),
	what3Words: z
		.string({ error: typeError("what3Words", "a string") })
		.trim()
		.regex(/^\/\/\/[a-z]+\.[a-z]+\.[a-z]+$/i, "what3Words must look like ///word.word.word."),
	address: text("address"),
	description: text("description"),
	bookTypes: textList("bookTypes"),
	directionNotes: z
		.string({ error: typeError("directionNotes", "a string or null") })
		.trim()
		.nullable(),
	accessibility: textList("accessibility"),
	openingHours: textList("openingHours"),
};

const allowedFields = Object.keys(bookswapShape).join(", ");

const bookswapFields = z.strictObject(bookswapShape, {
	error: (iss) => {
		if (iss.code === "invalid_type") return "Request body must be a JSON object.";
		if (iss.code === "unrecognized_keys") {
			return `Unknown field(s): ${iss.keys.join(", ")}. Allowed fields: ${allowedFields}.`;
		}
		return undefined;
	},
});

// These have DB defaults ([] / null)
export const createBookswapSchema = bookswapFields.partial({
	bookTypes: true,
	directionNotes: true,
	accessibility: true,
	openingHours: true,
});

export type CreateBookswapInput = z.infer<typeof createBookswapSchema>;

export const updateBookswapSchema = bookswapFields.partial().refine((data) => Object.keys(data).length > 0, {
	error: "Provide at least one field to update.",
	// Only when nothing else failed, e.g. a body of only unknown keys
	when: (payload) => payload.issues.length === 0,
});

export type UpdateBookswapInput = z.infer<typeof updateBookswapSchema>;
