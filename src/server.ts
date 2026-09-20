import "dotenv/config";

import express from "express";

import { db } from "./db.js";
import { bookswap } from "./schema.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.get("/", async (_req, res) => {
	try {
		const data = await db.select().from(bookswap);
		res.json(data);
	} catch (error) {
		console.error("Database query failed:", error);
		res.status(500).json({ error: "Failed to connect to the database." });
	}
});

app.listen(PORT, () => {
	console.log(`Listening to port http://localhost:${PORT}`);
});
