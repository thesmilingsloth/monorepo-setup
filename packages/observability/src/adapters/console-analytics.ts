import type { AnalyticsEvent } from "@bloombudget/definitions/types/analytics";

import { BaseAnalytics } from "@/core/analytics";

export class ConsoleAnalytics extends BaseAnalytics {
  track(event: AnalyticsEvent) {
    // biome-ignore lint/suspicious/noConsole: we need to use console for debugging
    console.info(
      "Track",
      event.name,
      this.enrichProperties(event.properties || {})
    );
  }

  identify(userId: string, traits?: Record<string, unknown>) {
    // biome-ignore lint/suspicious/noConsole: we need to use console for debugging
    console.info("Identify", userId, this.enrichProperties(traits || {}));
  }

  page(name: string, properties?: Record<string, unknown>) {
    // biome-ignore lint/suspicious/noConsole: we need to use console for debugging
    console.info("Page View", name, this.enrichProperties(properties || {}));
  }
}
