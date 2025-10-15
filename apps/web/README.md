## BloomBudget Web (Next.js)

Next.js 15 app using React 19. Integrates internal packages for services, flags, configuration, and observability.

### Scripts

- `pnpm dev` – start Next.js with Turbopack on port 3000
- `pnpm build` – production build
- `pnpm start` – run production server
- `pnpm analyze` – build with bundle analyzer
- `pnpm typecheck` – TypeScript checks

### Environment

This app uses utilities from `@bloombudget/next-config` and project-level dotenv setup. Define your env variables per Next.js conventions.

### Providers

Wrap the app with providers from internal packages:

```tsx
import { ApiClientProvider } from "@bloombudget/api-client";
import { HttpClient } from "./core/adapters/axios-http-client"; // implements definitions HttpClient
import { ObservabilityProvider } from "@bloombudget/observability";

export function RootProviders({ children }: { children: React.ReactNode }) {
  const httpClient = new HttpClient({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
  });

  return (
    <ObservabilityProvider
      logger={console}
      analytics={{ track: () => {}, identify: () => {} }}
    >
      <ApiClientProvider httpClient={httpClient}>{children}</ApiClientProvider>
    </ObservabilityProvider>
  );
}
```

### Using Services and Hooks

```tsx
import { useAuthService } from "@bloombudget/api-client/providers/services";
import { useLogin } from "@bloombudget/api-client/hooks/auth";

export default function LoginButton() {
  const auth = useAuthService();
  const { mutate, isPending } = useLogin(auth);

  return (
    <button
      onClick={() => mutate({ email: "a@b.com", password: "secret" })}
      disabled={isPending}
    >
      {isPending ? "Logging in..." : "Login"}
    </button>
  );
}
```

### Feature Flags

```ts
import { enableBetaFeatures } from "@bloombudget/feature-flags";

const enabled = await enableBetaFeatures("user-123");
```

### Config Helpers (Next.js)

```ts
// next.config.ts
import { config, withAnalyzer, withGitBuildId } from "@bloombudget/next-config";

export default withGitBuildId(withAnalyzer({ ...config }));
```
