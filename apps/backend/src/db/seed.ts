import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { db } from "./index.js";
import { carsTable, colorsTable } from "./schema.js";

const SENTINEL = resolve(import.meta.dirname, "../../.seeded");

export async function seed() {
	if (existsSync(SENTINEL)) {
		return;
	}

	console.log("Seeding database...");

	const colors = await db
		.insert(colorsTable)
		.values([
			{ name: "Red" },
			{ name: "Blue" },
			{ name: "White" },
			{ name: "Black" },
		])
		.returning();

	const colorMap = Object.fromEntries(colors.map((c) => [c.name, c.id]));

	await db.insert(carsTable).values([
		{
			make: "Toyota",
			model: "Corolla",
			buildDate: new Date("2023-03-15"),
			colorId: colorMap.White,
		},
		{
			make: "BMW",
			model: "3 Series",
			buildDate: new Date("2023-06-01"),
			colorId: colorMap.Black,
		},
		{
			make: "Ford",
			model: "Focus",
			buildDate: new Date("2022-11-20"),
			colorId: colorMap.Blue,
		},
		{
			make: "Mercedes",
			model: "C-Class",
			buildDate: new Date("2024-01-10"),
			colorId: colorMap.Red,
		},
		{
			make: "Audi",
			model: "A4",
			buildDate: new Date("2023-09-05"),
			colorId: colorMap.Black,
		},
	]);

	writeFileSync(SENTINEL, new Date().toISOString());
	console.log("Seeded 4 colors and 5 cars.");
}
