"use client";

import { ApiClientProvider } from "@bloombudget/api-client";
import type { ObservabilityConfig } from "@bloombudget/definitions/types/analytics";
import type { Environment } from "@bloombudget/definitions/types/env";
import { DesignSystemProvider } from "@bloombudget/design-system";
import { ObservabilityProvider } from "@bloombudget/observability";
import { ConsoleAnalytics } from "@/core/adapters/console-analytics";
import { ConsoleLogger } from "@/core/adapters/console-logger";
import { createDefaultHttpClient } from "@/core/http-client";
import { dotenv } from "@/dotenv";

const config: ObservabilityConfig = {
  serviceName: "web",
  version: "1.0.0",
  env: process.env.NODE_ENV as Environment,
};

export function RootProviders({ children }: React.PropsWithChildren) {
  const httpClient = createDefaultHttpClient(dotenv.NEXT_PUBLIC_API_URL);
  const analytics = new ConsoleAnalytics(config);
  const logger = new ConsoleLogger(config);

  return (
    <DesignSystemProvider>
      <ApiClientProvider httpClient={httpClient}>
        <ObservabilityProvider analytics={analytics} logger={logger}>
          {children}
        </ObservabilityProvider>
      </ApiClientProvider>
    </DesignSystemProvider>
  );
}
