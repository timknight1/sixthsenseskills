---
name: supabase-rls
description: Draft and review Supabase RLS policies, especially for organization-based access, authenticated user workflows, and auth.uid conventions. Use when asked to create or refine Supabase RLS SQL, membership gating, creator-only rules, or to interpret Supabase policy errors.
---

# Supabase RLS

Use the reference doc for policy patterns, naming conventions, and the `(select auth.uid())` convention.

## Quick start
- Read `references/supabase.md` before proposing policies.
- Prefer explicit `authenticated` role policies for app-facing access.
- When referencing the current user in SQL, use `(select auth.uid())`.
- Provide both `using` and `with check` clauses for `update` policies when needed.

## Output expectations
- Provide SQL blocks that can be run directly in Supabase.
- Call out any assumptions about table/column names and ask for confirmation if missing.
