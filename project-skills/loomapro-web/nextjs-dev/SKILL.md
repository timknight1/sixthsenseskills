---
name: nextjs-dev
description: Next.js development best practices for App Router projects, including routing, server actions, data fetching, RSC boundaries, and dynamic routes. Use when implementing or debugging Next.js routes, layouts, server actions, params handling, or when asked for Next.js-specific guidance.
---

# Next.js Dev

Use the reference doc for project conventions and common pitfalls.

## Quick start
- Read `references/nextjs.md` before proposing changes.
- Prefer server components by default; mark client components explicitly.
- For dynamic routes, handle `params` safely and avoid sync usage if params are async in the runtime.
- Keep routing structure aligned with App Router conventions.

## Output expectations
- Provide edits that match Next.js App Router idioms.
- Call out any assumptions about runtime (Node vs Edge) and data fetching.
