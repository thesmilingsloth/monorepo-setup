## @bloombudget/tsconfig

Shared TypeScript configurations for BloomBudget packages and apps.

### Usage

```json
// tsconfig.json
{
  "extends": "@bloombudget/tsconfig/base.json",
  "compilerOptions": {
    "strict": true
  }
}
```

For Next.js apps:

```json
// tsconfig.json
{
  "extends": "@bloombudget/tsconfig/nextjs.json"
}
```

For React libraries:

```json
// tsconfig.json
{
  "extends": "@bloombudget/tsconfig/react-library.json"
}
```
