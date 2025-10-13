import type {
  Analytics,
  AnalyticsEvent,
  ObservabilityConfig,
} from "@bloombudget/definitions/types/analytics";

export abstract class BaseAnalytics implements Analytics {
  protected readonly config: ObservabilityConfig;

  constructor(config: ObservabilityConfig) {
    this.config = config;
  }

  abstract track(event: AnalyticsEvent): void;
  abstract identify(userId: string, traits?: Record<string, unknown>): void;
  abstract page(name: string): void;

  protected enrichProperties(
    properties?: Record<string, unknown>
  ): Record<string, unknown> {
    return {
      ...properties,
      service: this.config.serviceName,
      env: this.config.env,
      version: this.config.version,
      timestamp: new Date().toISOString(),
    };
  }
}
