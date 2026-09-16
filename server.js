import "dotenv/config";
import { neon } from "@neondatabase/serverless";

import express from "express";
// import * as pgp from "pg-promise";

const app = express();
const { PORT } = process.env || 5000;

const sql = neon(process.env.DATABASE_URL);
app.get("/", async (req, res) => {
	try {
		const data = await sql`SELECT * FROM "Bookswap"`;
		res.json(data);
	} catch (error) {
		console.error("Database query failed:", error);
		res.status(500).json({ error: "Failed to connect to the database." });
	}
});




app.listen(PORT, () => {
	console.log(`Listening to port http://localhost:${PORT}`);
});
