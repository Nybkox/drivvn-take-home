import { relations } from "drizzle-orm";
import { int, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const colorsTable = sqliteTable("colors", {
	id: int().primaryKey({ autoIncrement: true }),
	name: text().notNull(),
});
export const insertColorSchema = createInsertSchema(colorsTable);

export const carsTable = sqliteTable("cars", {
	id: int().primaryKey({ autoIncrement: true }),
	make: text().notNull(),
	model: text().notNull(),
	buildDate: integer("build_date", { mode: "timestamp" }).notNull(),
	colorId: integer("color_id")
		.notNull()
		.references(() => colorsTable.id),
});
export const insertCarSchema = createInsertSchema(carsTable, {
	buildDate: z.coerce.date(),
});

export const selectCarWithColorSchema = createSelectSchema(carsTable).extend({
	color: createSelectSchema(colorsTable),
});

export const carsRelations = relations(carsTable, ({ one }) => ({
	color: one(colorsTable, {
		fields: [carsTable.colorId],
		references: [colorsTable.id],
	}),
}));
