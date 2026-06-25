# Next.js Dev Reference

## App Router conventions
- Prefer Server Components; add `"use client"` only when needed.
- Route files: `app/<route>/page.tsx`, layout: `app/<route>/layout.tsx`.
- Dynamic routes live in bracket folders, e.g. `app/[handle]/page.tsx`.

## Params and runtime
- If runtime treats `params` as async, make the page `async` and `await params`.
- Avoid using `params` before the await when applicable.

## Server actions
- Co-locate actions with routes or feature folders.
- Keep actions pure and return typed results.
- Avoid leaking server-only logic into client components.

## Data fetching
- Use server-side data fetching in RSC where possible.
- Handle redirects and `notFound()` in server components.
