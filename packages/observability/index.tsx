"use client";

import type { Analytics } from "@bloombudget/definitions/types/analytics";
import type { Logger } from "@bloombudget/definitions/types/logger";
import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

export type Observability = {
  logger: Logger;
  analytics: Analytics;
};

const ObservabilityContext = createContext<Observability | null>(null);

export function ObservabilityProvider({
  children,
  logger,
  analytics,
}: PropsWithChildren<Observability>) {
  return (
    <ObservabilityContext.Provider value={{ logger, analytics }}>
      {children}
    </ObservabilityContext.Provider>
  );
}

function useObservability<T extends keyof Observability>(
  utilityName: T
): Observability[T] {
  const observability = useContext(ObservabilityContext);

  if (!observability) {
    throw new Error(
      "'useObservability' must be used within an ObservabilityProvider"
    );
  }

  return observability[utilityName];
}

export const useLogger = () => useObservability("logger");
export const useAnalytics = () => useObservability("analytics");
