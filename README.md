# CourseRank

CourseRank helps learners compare courses using practical decision factors: price, expected outcomes, demand, risk, timeline, and personal fit.

## Repository Structure

```txt
apps/
  web/        React + TypeScript + Vite frontend
  api/        Backend service placeholder for NestJS
packages/
  shared/     Shared TypeScript types and utilities
docs/
  PRODUCT.md
  ARCHITECTURE.md
```

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, Framer Motion
- Backend: NestJS and TypeScript, to be scaffolded in `apps/api`
- Database: PostgreSQL with Prisma
- Search: Typesense
- Jobs/cache: Redis and BullMQ
- Auth: Clerk
- Deploy: Vercel for frontend, Render or Fly.io for backend, Neon or Supabase for Postgres
- Monitoring: Sentry and PostHog
- Payments: Stripe later if premium features are added

## Current Status

The frontend app exists in `apps/web`.

The backend folder is prepared but intentionally does not install NestJS yet. Add it when the API work begins.

## Run The Frontend

From the monorepo root:

```sh
corepack pnpm dev:web
```

Or from the frontend app:

```sh
cd apps/web
corepack pnpm dev
```

## Build And Lint

```sh
corepack pnpm build
corepack pnpm lint
```

## Run The Backend

```sh
corepack pnpm dev:api
```

The API runs on `http://localhost:4000` and uses the `/api` prefix.

Useful endpoints:

```txt
GET /api/health
GET /api/courses
GET /api/courses/:id
GET /api/rankings
GET /api/docs
```

## Environment Files

Copy the example files before running real services:

```txt
apps/web/.env.example
apps/api/.env.example
```

Never commit real `.env` files.
