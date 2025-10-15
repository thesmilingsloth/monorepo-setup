## @bloombudget/next-config

Reusable Next.js configuration and helpers.

### Exports

- `config` – base `NextConfig` with image formats, rewrites stub, and sane defaults
- `withAnalyzer(sourceConfig)` – wrap config with `@next/bundle-analyzer`
- `withGitBuildId(sourceConfig)` – sets build id to latest git commit hash

### Usage

```ts
// next.config.ts
import { config, withAnalyzer, withGitBuildId } from "@bloombudget/next-config";

export default withGitBuildId(withAnalyzer({ ...config }));
```

### Dependencies

- `@next/bundle-analyzer`
- `@t3-oss/env-*` and `zod` for environment schema support in consuming apps
