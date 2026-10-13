import { db } from "./db.js";
import { bookswap } from "./schema/index.js";

const seedData: (typeof bookswap.$inferInsert)[] = [
	{
		imageURL: "/pub.png",
		nameOfEstablishment: "Office building",
		what3Words: "///evolves.beaten.third",
		address: "45 london street, RH164EA",
		description: "Beautiful place for social gathering",
		bookTypes: ["teens", "children"],
		directionNotes: "behind the door",
		accessibility: ["ramp", "lift", "automatic_doors"],
		openingHours: ["monday - 7am-5pm", "Tuesday - 8am-4pm"],
	},
	{
		imageURL: "/cafe.png",
		nameOfEstablishment: "The Corner Cafe",
		what3Words: "///apple.river.stone",
		address: "12 high street, RH161AB",
		description: "Cosy cafe with a shelf of swapped paperbacks",
		bookTypes: ["fiction", "crime"],
		directionNotes: null,
		accessibility: ["ramp"],
		openingHours: ["monday - 8am-4pm", "saturday - 9am-2pm"],
	},
	{
		imageURL: "/library.png",
		nameOfEstablishment: "Village Hall",
		what3Words: "///green.lamp.walks",
		address: "3 church lane, RH162CD",
		description: "Community hall with a free book swap by the entrance",
		bookTypes: ["children", "non-fiction"],
		directionNotes: "next to the noticeboard",
		accessibility: ["lift", "automatic_doors"],
		openingHours: ["monday - 9am-5pm", "friday - 9am-3pm"],
	},
];

async function seed() {
	// Seeding wipes the table, so never allow it against production
	if (process.env.NODE_ENV === "production") {
		throw new Error("Refusing to seed: NODE_ENV is 'production'. Seeding deletes all bookswaps.");
	}

	console.log("Seeding Bookswap table...");
	// batch runs as one transaction: if the insert fails, the delete is rolled back
	const [, inserted] = await db.batch([
		db.delete(bookswap),
		db.insert(bookswap).values(seedData).returning({ id: bookswap.id }),
	]);
	console.log(`Inserted ${inserted.length} bookswaps.`);
}

seed().catch((error) => {
	console.error("Seeding failed:", error);
	process.exit(1);
});
