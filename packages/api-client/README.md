## @bloombudget/api-client

Service layer and React Query providers for BloomBudget apps.

### Features

- `ApiClientProvider` – wires HttpClient, Services, and React Query (with Devtools)
- `ServicesProvider` – exposes typed service instances (e.g., `AuthService`)
- `useLogin` and other hooks – React Query hooks per service operations

### Installation

This is a workspace package. In consuming apps, add dependency as `workspace:*` and ensure `react` v19 peer is satisfied.

### Usage

```tsx
import { ApiClientProvider } from "@bloombudget/api-client";
import type { HttpClient } from "@bloombudget/definitions/types/http";

const httpClient: HttpClient = /* your adapter instance */ null as any;

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApiClientProvider httpClient={httpClient}>{children}</ApiClientProvider>
  );
}
```

#### Accessing Services

```tsx
import { useAuthService } from "@bloombudget/api-client/providers/services";

const auth = useAuthService();
await auth.getProfile();
```

#### Hooks Example

```tsx
import { useAuthService } from "@bloombudget/api-client/providers/services";
import { useLogin } from "@bloombudget/api-client/hooks/auth";

const auth = useAuthService();
const { mutate, data, isPending } = useLogin(auth);
```

### Services

```ts
import { BaseService } from "@/core/base-service";

export class AuthService extends BaseService {
  login(payload) {
    return this.client.post(this.buildUrl("/auth/login"), payload);
  }
  getProfile() {
    return this.client.get(this.buildUrl("/auth/profile"));
  }
}
```

### Development

- `pnpm typecheck` – package type checks
- `pnpm clean` – remove build artifacts
