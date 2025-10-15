## @bloombudget/definitions

Shared types, interfaces, enums, and constants for BloomBudget apps.

### What It Provides

- `types/*` – e.g., `auth`, `http`, `analytics`, `logger`, `feature-flags`
- `constants/*` – e.g., `date-formats`, `feature-flags`, `services`, `logger`

### Importing

```ts
import type { HttpClient } from "@bloombudget/definitions/types/http";
import { FEATURE_FLAG } from "@bloombudget/definitions/constants/feature-flags";
```

### Build & Exports

Built with `tsup`. Exports map provides `.` plus deep imports for `types/*` and `constants/*`.

### Peer Dependencies

- `react` >= 19 (for some type surfaces)
- `zod` ^4 (for env/config schemas)
