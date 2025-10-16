import type { Environment } from "./env";

export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, unknown>;
}

export interface Analytics {
  track(event: AnalyticsEvent): void;

  identify(userId: string, traits?: Record<string, unknown>): void;

  page(page: string, properties?: Record<string, unknown>): void;
}

export interface ObservabilityConfig {
  serviceName: string;
  version: string;
  env: Environment;
}
