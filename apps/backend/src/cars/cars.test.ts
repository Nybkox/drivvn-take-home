import { beforeAll, describe, expect, test } from "vitest";
import app from "../app.js";
import { db } from "../db/index.js";
import { carsTable, colorsTable } from "../db/schema.js";

let colorId: number;

beforeAll(async () => {
	const [color] = await db
		.insert(colorsTable)
		.values({ name: "TestRed" })
		.returning();
	colorId = color.id;
});

describe("GET /cars", () => {
	test("returns 200 with array", async () => {
		const res = await app.request("/cars");
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(Array.isArray(body)).toBe(true);
	});
});

describe("POST /cars", () => {
	test("creates car with valid body", async () => {
		const res = await app.request("/cars", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				make: "TestMake",
				model: "TestModel",
				buildDate: "2024-01-01",
				colorId,
			}),
		});
		expect(res.status).toBe(201);
		const body = await res.json();
		expect(body.make).toBe("TestMake");
	});

	test("returns 400 for invalid colorId", async () => {
		const res = await app.request("/cars", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				make: "Bad",
				model: "Car",
				buildDate: "2024-01-01",
				colorId: 99999,
			}),
		});
		expect(res.status).toBe(400);
	});
});

describe("GET /cars/:id", () => {
	test("returns car with color", async () => {
		const [car] = await db
			.insert(carsTable)
			.values({
				make: "GetTest",
				model: "Model",
				buildDate: new Date("2024-01-01"),
				colorId,
			})
			.returning();

		const res = await app.request(`/cars/${car.id}`);
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(body.make).toBe("GetTest");
		expect(body.color).toBeDefined();
		expect(body.color.name).toBe("TestRed");
	});

	test("returns 404 for missing car", async () => {
		const res = await app.request("/cars/99999");
		expect(res.status).toBe(404);
	});
});

describe("DELETE /cars/:id", () => {
	test("deletes existing car", async () => {
		const [car] = await db
			.insert(carsTable)
			.values({
				make: "DeleteMe",
				model: "Model",
				buildDate: new Date("2024-01-01"),
				colorId,
			})
			.returning();

		const res = await app.request(`/cars/${car.id}`, { method: "DELETE" });
		expect(res.status).toBe(200);
	});

	test("returns 404 for missing car", async () => {
		const res = await app.request("/cars/99999", { method: "DELETE" });
		expect(res.status).toBe(404);
	});
});
