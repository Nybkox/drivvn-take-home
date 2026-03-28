import { defineConfig } from "vitest/config";
import { TEST_DB_FILE_NAME } from "./src/test-setup.js";

export default defineConfig({
	test: {
		env: {
			NODE_ENV: "test",
			DB_FILE_NAME: TEST_DB_FILE_NAME,
		},
		globalSetup: "./src/test-setup.ts",
	},
});
