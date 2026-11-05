CREATE TABLE "Bookswap" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"imageURL" varchar NOT NULL,
	"nameOfEstablishment" varchar NOT NULL,
	"what3Words" varchar NOT NULL,
	"address" varchar NOT NULL,
	"description" text NOT NULL,
	"bookTypes" text[] DEFAULT '{}' NOT NULL,
	"directionNotes" text,
	"accessibility" text[] DEFAULT '{}' NOT NULL,
	"openingHours" text[] DEFAULT '{}' NOT NULL
);
