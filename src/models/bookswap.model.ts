import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const bookswap = pgTable("Bookswap", {
	id: uuid().defaultRandom().primaryKey(),
	nameOfEstablishment: varchar(),
});
