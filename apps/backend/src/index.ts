import { serve } from "@hono/node-server";
import app from "./app.js";
import { seed } from "./db/seed.js";
import { env } from "./env.js";

seed().then(() => {
	serve(
		{
			fetch: app.fetch,
			port: env.PORT,
		},
		(info) => {
			console.log(`Server is running on http://localhost:${info.port}`);
		},
	);
});
