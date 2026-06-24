# CourseRank Web

React frontend for CourseRank.

The app is currently auth-only and uses Clerk for sign-in/sign-up.

## Run

```sh
pnpm dev
```

From the monorepo root, use:

```sh
pnpm dev:web
```

## Environment

Copy `.env.example` to `.env.local` and add your Clerk publishable key.

```txt
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```
