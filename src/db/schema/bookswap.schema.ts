import { pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";

export const bookswap = pgTable("Bookswap", {
	id: uuid().defaultRandom().primaryKey(),
	imageURL: varchar().notNull(),
	nameOfEstablishment: varchar().notNull(),
	what3Words: varchar().notNull(),
	address: varchar().notNull(),
	description: text().notNull(),
	bookTypes: text().array().notNull().default([]),
	directionNotes: text(),
	accessibility: text().array().notNull().default([]),
	openingHours: text().array().notNull().default([]),
});

export type Bookswap = typeof bookswap.$inferSelect;
