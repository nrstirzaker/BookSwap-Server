import type { Request, Response } from "express";
import { asc, count, eq } from "drizzle-orm";

import { db } from "../db/db.js";
import { bookswap } from "../db/schema/index.js";
import { AppError } from "../utils/appError.js";
import { parseInput } from "../utils/parseInput.js";
import {
	listBookswapsQuerySchema,
	type CreateBookswapInput,
	type UpdateBookswapInput,
} from "../validation/bookswap.validation.js";

export async function getAllBookswaps(req: Request, res: Response) {
	console.log("Fetching all bookswaps...");
	// req.query is read-only in Express 5
	const { limit, offset } = parseInput(listBookswapsQuerySchema, req.query);

	// id tiebreaker keeps page order stable
	const [data, [{ total }]] = await db.batch([
		db
			.select()
			.from(bookswap)
			.orderBy(asc(bookswap.nameOfEstablishment), asc(bookswap.id))
			.limit(limit)
			.offset(offset),
		db.select({ total: count() }).from(bookswap),
	]);

	res.status(200).json({ data, pagination: { total, limit, offset } });
}

export async function getBookswap(req: Request, res: Response) {
	const id = req.params.id as string;

	const [found] = await db.select().from(bookswap).where(eq(bookswap.id, id));
	if (!found) {
		throw new AppError("Bookswap not found.", 404);
	}
	res.status(200).json(found);
}

export async function createBookswap(req: Request, res: Response) {
	const input: CreateBookswapInput = req.body;

	const [created] = await db.insert(bookswap).values(input).returning();
	res.status(201).location(`${req.baseUrl}/${created.id}`).json(created);
}

export async function updateBookswap(req: Request, res: Response) {
	const id = req.params.id as string;
	const changes: UpdateBookswapInput = req.body;

	const [updated] = await db.update(bookswap).set(changes).where(eq(bookswap.id, id)).returning();
	if (!updated) {
		throw new AppError("Bookswap not found.", 404);
	}
	res.status(200).json(updated);
}

export async function deleteBookswap(req: Request, res: Response) {
	const id = req.params.id as string;

	const [deleted] = await db.delete(bookswap).where(eq(bookswap.id, id)).returning();
	if (!deleted) {
		throw new AppError("Bookswap not found.", 404);
	}
	res.status(204).send();
}
