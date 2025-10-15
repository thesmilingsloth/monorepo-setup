## @bloombudget/design-system

Design utilities, theming, and primitives for BloomBudget apps.

### Contents

- Theming via `next-themes` provider (`providers/theme.tsx`)
- Utilities: `lib/fonts.ts`, `lib/utils.ts`
- Tailwind v4 utilities and helpers (`class-variance-authority`, `clsx`, `tailwind-merge`)

### Usage

```tsx
import { ThemeProvider } from "@bloombudget/design-system/providers/theme";

export function UIProviders({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
```

### Tailwind/PostCSS

This package expects Tailwind v4 and `@tailwindcss/postcss` in the app. See the app’s `postcss.config.mjs` and global CSS setup.

### Peer Dependencies

- `next` 15.5.4
- `react` >= 19
