import { eq } from "drizzle-orm";
import { createSelectSchema } from "drizzle-zod";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { describeRoute, validator } from "hono-openapi";
import z from "zod";
import { jsonResponse, notFoundResponse } from "../common/openapi.js";
import { idParamSchema } from "../common/schemas.js";
import { db } from "../db/index.js";
import {
	carsTable,
	colorsTable,
	insertCarSchema,
	selectCarWithColorSchema,
} from "../db/schema.js";

const app = new Hono();

app.get(
	"/",
	describeRoute({
		description: "Get all cars",
		responses: {
			200: jsonResponse({ schema: z.array(selectCarWithColorSchema) }),
		},
	}),
	async (c) => {
		const cars = await db.query.carsTable.findMany({
			with: { color: true },
		});

		return c.json(cars);
	},
);

app.get(
	"/:id",
	describeRoute({
		description: "Get car by ID",
		responses: {
			200: jsonResponse({ schema: selectCarWithColorSchema }),
			...notFoundResponse(),
		},
	}),
	validator("param", idParamSchema),
	async (c) => {
		const id = c.req.valid("param").id;

		const car = await db.query.carsTable.findFirst({
			where: eq(carsTable.id, id),
			with: { color: true },
		});

		if (!car) throw new HTTPException(404, { message: "Car not found" });
		return c.json(car);
	},
);

app.delete(
	"/:id",
	describeRoute({
		description: "Delete car by ID",
		responses: {
			200: jsonResponse({
				schema: z.object({ message: z.string() }),
			}),
			...notFoundResponse(),
		},
	}),
	validator("param", idParamSchema),
	async (c) => {
		const id = c.req.valid("param").id;
		const res = await db.delete(carsTable).where(eq(carsTable.id, id));

		if (res.rowsAffected === 0) {
			throw new HTTPException(404, { message: "Car not found" });
		}
		return c.json({ message: `Car ${id} was deleted` }, 200);
	},
);

app.post(
	"/",
	describeRoute({
		description: "Create a new car",
		responses: {
			201: jsonResponse({
				schema: createSelectSchema(carsTable),
				description: "Car created",
			}),
		},
	}),
	validator("json", insertCarSchema),
	async (c) => {
		const data = c.req.valid("json");

		const color = await db
			.select({ id: colorsTable.id })
			.from(colorsTable)
			.where(eq(colorsTable.id, data.colorId))
			.get();
		if (!color) throw new HTTPException(400, { message: "Invalid colorId" });

		const [created] = await db.insert(carsTable).values(data).returning();
		return c.json(created, 201);
	},
);

export default app;
