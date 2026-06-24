# CourseRank API

NestJS backend for CourseRank.

## Run

```sh
pnpm dev:api
```

The API defaults to `http://localhost:4000` and uses the `/api` prefix.

## Current Endpoints

- `GET /api/health`
- `GET /api/courses`
- `GET /api/courses/:id`
- `GET /api/rankings`

## Database

Prisma is configured in `prisma/schema.prisma`.

Generate the Prisma client:

```sh
pnpm db:generate
```

Run migrations after `DATABASE_URL` points to a real Postgres database:

```sh
pnpm db:migrate
```
