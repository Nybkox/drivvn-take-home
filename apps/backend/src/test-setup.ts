import { unlinkSync } from "node:fs";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";

export const TEST_DB_FILE_NAME = "file:test.db";

export async function setup() {
	const db = drizzle(TEST_DB_FILE_NAME);
	await migrate(db, { migrationsFolder: "./drizzle" });
}

export async function teardown() {
	try {
		unlinkSync(TEST_DB_FILE_NAME.replace(/^file:/, ""));
	} catch {}
}
