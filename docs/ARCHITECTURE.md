# CourseRank Architecture

## Overview

CourseRank is organized as a TypeScript monorepo with separate frontend and backend apps.

The monorepo uses pnpm workspaces and Turborepo.

```txt
apps/web  -> React frontend
apps/api  -> NestJS backend
packages/shared -> shared types and utilities
```

## Frontend

The frontend uses React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

Responsibilities:

- Landing pages
- Auth UI
- Course browsing
- Course comparison
- User profile intake
- Search and ranking views

## Backend

The backend will use NestJS with TypeScript.

Responsibilities:

- API routes
- Auth verification
- Course data management
- Ranking logic
- Search indexing
- Background jobs
- Admin workflows

## Database

PostgreSQL is the primary database.

Prisma will manage:

- Schema definitions
- Migrations
- Type-safe database access

Core tables later may include:

- users
- courses
- providers
- categories
- reviews
- rankings
- saved_courses
- comparisons

## Search

Typesense will be added when the course catalog needs fast search, filtering, sorting, and faceting.

Search documents should be derived from PostgreSQL, not treated as the source of truth.

## Jobs And Cache

Redis and BullMQ will be added when background work becomes necessary.

Use jobs for:

- Search index sync
- Ranking recalculation
- Data import
- Data cleanup
- Email/report generation

## Auth

Clerk is the recommended auth provider for the first production version.

The backend should verify Clerk sessions before serving private user data.

## Deployment

- Frontend: Vercel
- Backend: Render or Fly.io
- Database: Neon or Supabase Postgres
- Search: Typesense Cloud or self-hosted Typesense
- Redis: Upstash Redis

## Operating Principle

Start with a modular monolith. Split services only when operational needs make it worthwhile.
