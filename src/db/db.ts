import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL_UNPOOLED) {
	throw new Error("DATABASE_URL_UNPOOLED is not set in the .env file");
}

const sql = neon(process.env.DATABASE_URL_UNPOOLED);
export const db = drizzle(sql);
