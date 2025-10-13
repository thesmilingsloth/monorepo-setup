import type { LogLevel } from "@bloombudget/definitions/types/logger";

import { BaseLogger } from "@/core/logger";

export class ConsoleLogger extends BaseLogger {
  log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
    // biome-ignore lint/suspicious/noConsole: we need to use console for debugging
    console[level](`[${this.config.serviceName}] ${message}`, meta);
  }
}
