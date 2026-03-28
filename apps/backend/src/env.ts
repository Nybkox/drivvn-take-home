import { configDotenv } from "dotenv";
import { z } from "zod";

if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test") {
	configDotenv();
}

const envSchema = z.object({
	NODE_ENV: z
		.enum(["development", "production", "test"])
		.default("development"),
	PORT: z.coerce.number().int().positive().default(3000),
	DB_FILE_NAME: z.string().min(1, "DB_FILE_NAME is required"),
});

export type Env = z.infer<typeof envSchema>;

export const env = envSchema.parse(process.env);
