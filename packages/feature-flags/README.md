## @bloombudget/feature-flags

Simple helpers to evaluate feature flags using the `flags` library.

### API

- `enableBetaFeatures(userId: string): Promise<boolean>` – checks `FEATURE_FLAG.ENABLE_BETA_FEATURES` for a user
- `checkFlag(key: string, userId: string): Promise<boolean>` – low-level check (internal helper)

### Usage

```ts
import { enableBetaFeatures } from "@bloombudget/feature-flags";

const enabled = await enableBetaFeatures("user-123");
if (enabled) {
  // render beta UI
}
```

You can also build API access endpoints (example scaffold in `access.ts`) to expose flag definitions for admin tooling.

### Peer Dependencies

- `next` 15.5.4
- `react` >= 19
