# Drivvn Backend

Hono + Drizzle ORM + libsql (SQLite). REST API with OpenAPI/Swagger.

## Scripts

- `pnpm dev` — start dev server with tsx watch (port 3000)
- `pnpm build` — compile TypeScript
- `pnpm start` — run compiled output
- `pnpm test` — run Vitest integration tests (uses throwaway `test.db`)
- `pnpm db:gen` — generate Drizzle migrations
- `pnpm db:migrate` — apply migrations
- `pnpm db:seed` — seed data
