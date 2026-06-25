---
name: supabase-server-actions
description: Server-first mutation pattern for this codebase using Next.js Server Actions + Supabase server client with RLS. Use when implementing or refactoring mutations, form actions, or when wiring client forms to server actions with `useActionState`/`useFormStatus` and Supabase.
---

# Supabase Server Actions

## Baseline pattern
- Use server actions that call `createClient(cookies())` so RLS still applies.
- Keep mutations server-first; only use service role for admin/internal tasks.
- Return `ActionResult`-shaped responses from server actions for consistent error handling.

## Client wiring
- Use `useActionState` in client components to connect forms to server actions.
- Use `FormSubmitButton` + `useFormStatus` for pending state.
- Use `getFieldError`/`getActionError` to surface field and form errors.
- Track dirty state locally; disable submit when unchanged.

## Local helpers in this repo
- Server actions: `app/**/actions.ts`
- Action results: `types/server-actions.ts`
- Form error helpers: `lib/server-actions/formErrors.ts`
- Submit button: `components/forms/FormSubmitButton.tsx`

## Example reference
- Profile update flow: `app/account/actions.ts` + `components/account/AccountProfileForm.tsx`
