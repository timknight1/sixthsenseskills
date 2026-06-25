# Supabase RLS Reference

## Conventions
- Use `(select auth.uid())` instead of `auth.uid()`.
- Prefer explicit `authenticated` role policies for app access.

## Common patterns
- Creator-only insert:
```sql
with check (created_by_id = (select auth.uid()))
```

- Membership-gated select:
```sql
using (
  exists (
    select 1
    from public.organization_users ou
    where ou.organization_id = organizations.id
      and ou.user_id = (select auth.uid())
      and ou.active = true
  )
)
```

- Creator-only self-membership insert:
```sql
with check (
  user_id = (select auth.uid())
  and exists (
    select 1
    from public.organizations o
    where o.id = organization_users.organization_id
      and o.created_by_id = (select auth.uid())
  )
)
```
