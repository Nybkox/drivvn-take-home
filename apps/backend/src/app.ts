import { swaggerUI } from "@hono/swagger-ui";
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { logger } from "hono/logger";
import { openAPIRouteHandler } from "hono-openapi";
import cars from "./cars/index.js";

const app = new Hono();

app.use(logger());

app.onError((err, c) => {
	if (err instanceof HTTPException) {
		return c.json({ error: err.message }, err.status);
	}

	console.error(err);
	return c.json({ error: "Internal Server Error" }, 500);
});

app.route("/cars", cars);

app.get("/openapi", openAPIRouteHandler(app));
app.get("/docs", swaggerUI({ url: "/openapi" }));

export default app;
