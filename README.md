# Drivvn

Monorepo managed with Turborepo and pnpm.

## Apps

| App             | Stack                                | Dev server             | Port |
| --------------- | ------------------------------------ | ---------------------- | ---- |
| `apps/frontend` | Vite + React + Tailwind v4 + DaisyUI | `pnpm dev`             | 5173 |
| `apps/backend`  | Hono + Drizzle (libsql)              | `pnpm dev` (tsx watch) | 3000 |

## Commands

Root commands run across all apps via Turbo:

```sh
pnpm dev          # start both apps
pnpm build        # build all
pnpm test         # run all tests (cached by turbo)
pnpm check        # biome check --write (all apps)
pnpm check-types  # tsc (all apps)
```

Run in a single app:

```sh
pnpm --filter frontend dev
pnpm --filter backend test
```

## Backend database

```sh
pnpm --filter backend db:gen      # generate migrations
pnpm --filter backend db:migrate  # apply migrations
pnpm --filter backend db:seed     # seed data
```

## Tests

Both apps use Vitest. Runs are cached by Turbo.

```sh
pnpm test                          # all apps
pnpm --filter frontend test
pnpm --filter backend test
```

**Frontend** — unit tests for pure utils (`shuffleArray`, `getMatch`).
**Backend** — API integration tests against a throwaway SQLite db:
