## @bloombudget/observability

Context provider and hooks for logger and analytics utilities.

### API

- `ObservabilityProvider` – supply `logger` and `analytics` implementations
- `useLogger()` – access the provided logger
- `useAnalytics()` – access the provided analytics

### Usage

```tsx
import {
  ObservabilityProvider,
  useLogger,
  useAnalytics,
} from "@bloombudget/observability";

function AppProviders({ children }: { children: React.ReactNode }) {
  const logger = console; // implement @bloombudget/definitions Logger interface
  const analytics = { track: () => {}, identify: () => {} };

  return (
    <ObservabilityProvider logger={logger} analytics={analytics}>
      {children}
    </ObservabilityProvider>
  );
}

function Example() {
  const log = useLogger();
  const analytics = useAnalytics();
  log.info("Hello");
  analytics.track("event");
  return null;
}
```

### Peer Dependencies

- `react` >= 19
