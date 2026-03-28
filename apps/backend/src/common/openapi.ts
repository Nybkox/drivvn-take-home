import type { StatusCode } from "hono/utils/http-status";
import { type ResponsesWithResolver, resolver } from "hono-openapi";
import type { ZodType } from "zod";

type ResponseObjectWithResolver = ResponsesWithResolver[string];

export const jsonResponse = ({
	schema,
	description = "Success",
}: {
	schema: ZodType;
	description?: string;
}): ResponseObjectWithResolver => ({
	description,
	content: {
		"application/json": {
			schema: resolver(schema),
		},
	},
});

export const notFoundResponse = ({
	description = "Not found",
	status = 404,
}: {
	description?: string;
	status?: StatusCode;
} = {}): ResponsesWithResolver => ({
	[status]: { description },
});
