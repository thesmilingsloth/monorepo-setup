import type { Analytics } from "@bloombudget/definitions/types/analytics";
import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

const AnalyticsContext = createContext<Analytics | null>(null);

export function AnalyticsProvider({
  children,
  analytics,
}: PropsWithChildren<{ analytics: Analytics }>) {
  return (
    <AnalyticsContext.Provider value={analytics}>
      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics() {
  const analytics = useContext(AnalyticsContext);

  if (!analytics) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider");
  }

  return analytics;
}
