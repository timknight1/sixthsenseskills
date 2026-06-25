---
name: "material-svg-icons"
description: "Use LoomaPro's icon system based on @material-design-icons/svg. Trigger for any icon add/update/migration task, sizing consistency issues, or when replacing lucide/icons across app and UI components."
---

# Material SVG Icons

Use this skill when the task involves icons.

## Stack

- Icon source package: `@material-design-icons/svg`
- Registry: `components/ui/icons.ts`
- Render wrapper: `components/ui/Icon.tsx`
- Global base size token: `--icon-size` in `app/globals.css`

## Rules

1. Never import icon files directly in feature code.
2. Import icon symbols from `@ui/icons` only.
3. Render all icons through `<Icon as={SomeIcon} ... />`.
4. Prefer semantic `size` prop (`xs|sm|md|lg|xl`) over hardcoded sizing.
5. Use `className` only for color/alignment overrides.

## Adding a New Icon

1. Find icon filename in `node_modules/@material-design-icons/svg/{style}/`.
2. Add import + export alias in `components/ui/icons.ts`.
3. Use lucide-style export naming (`SomethingIcon`) for consistency.
4. Consume with:

```tsx
import { SearchIcon } from "@ui/icons";
import { Icon } from "@ui/Icon";

<Icon as={SearchIcon} size="sm" className="text-muted-foreground" />;
```

## Global Sizing

- Change `--icon-size` in `app/globals.css` to scale icons app-wide.
- Use local `size` prop when a component needs an exception.

## Migration Checklist

- [ ] No `lucide-react` imports remain.
- [ ] No direct `@material-design-icons/svg/...` imports outside `components/ui/icons.ts`.
- [ ] All icon JSX uses `<Icon as={...} />`.
- [ ] Typecheck passes.
