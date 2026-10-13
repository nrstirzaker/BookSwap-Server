import type { Request, Response } from "express";
import { eq } from "drizzle-orm";

import { db } from "../db/db.js";
import { bookswap } from "../db/schema/index.js";
import { AppError } from "../utils/appError.js";
import type { CreateBookswapInput, UpdateBookswapInput } from "../validation/bookswap.validation.js";

export async function getAllBookswaps(_req: Request, res: Response) {
	console.log("Fetching all bookswaps...");
	const data = await db.select().from(bookswap);
	res.status(200).json(data);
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
	const input: CreateBookswapInput = req.body; // validated by validateBody(createBookswapSchema)

	const [created] = await db.insert(bookswap).values(input).returning();
	res.status(201).location(`${req.baseUrl}/${created.id}`).json(created);
}

export async function updateBookswap(req: Request, res: Response) {
	const id = req.params.id as string;
	const changes: UpdateBookswapInput = req.body; // validated by validateBody(updateBookswapSchema)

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
