## BloomBudget Frontend Monorepo

Monorepo for the BloomBudget frontend built with Next.js and a set of internal packages. Managed with pnpm workspaces and Turbo.

### Tech Stack

- **Monorepo**: pnpm, Turbo
- **App**: Next.js 15, React 19
- **Packages**:
  - `@bloombudget/api-client` – React Query + service layer with providers
  - `@bloombudget/definitions` – shared types, enums, constants
  - `@bloombudget/design-system` – theming, utilities, UI primitives
  - `@bloombudget/feature-flags` – flag helpers built on `flags`
  - `@bloombudget/next-config` – reusable Next.js config helpers
  - `@bloombudget/observability` – logger/analytics provider + hooks
  - `@bloombudget/tsconfig` – shared TypeScript configs

### Requirements

- Node >= 18
- pnpm 9.x

### Getting Started

```bash
pnpm install
pnpm dev
```

This will run Turbo in dev mode and start the app(s) as needed. App default port: `apps/web-app` on 3000.

### Workspace Scripts (root)

- `pnpm dev` – run dev servers via Turbo
- `pnpm build` – build all apps and packages
- `pnpm analyze` – analyze Turbo graph
- `pnpm typecheck` – type-check across the workspace
- `pnpm prepare` – Turbo prepare
- `pnpm prepare-apps` – install + prepare only in `apps/**`
- `pnpm prepare-packages` – install + prepare only in `packages/**`
- `pnpm clean` – clean root `node_modules`
- `pnpm delete-build` – remove build outputs
- `pnpm delete-deps` – remove workspace `node_modules`

### Project Structure

- `apps/web-app` – Next.js application
- `packages/api-client` – service layer and React Query providers
- `packages/definitions` – shared contracts (types/constants)
- `packages/design-system` – theming and UI utilities
- `packages/feature-flags` – feature flag helpers
- `packages/next-config` – Next.js config utilities
- `packages/observability` – logger/analytics context and hooks
- `packages/tsconfig` – TypeScript config presets

### Conventional Development Flow

1. Update contracts in `packages/definitions`
2. Implement services/hooks in `packages/api-client`
3. Consume from `apps/web-app`

### Troubleshooting

- If builds fail with missing types, run `pnpm build` at root to ensure packages are built
- If dependency issues arise, try `pnpm delete-deps && pnpm install`

### License

MIT (see individual packages for details if specified)
