import type { ObservabilityConfig } from "@bloombudget/definitions/types/analytics";
import type {
  Logger as LoggerInterface,
  LogLevel,
} from "@bloombudget/definitions/types/logger";

export abstract class Logger implements LoggerInterface {
  protected readonly config: ObservabilityConfig;

  constructor(config: ObservabilityConfig) {
    this.config = config;
  }

  abstract log(
    level: LogLevel,
    message: string,
    meta?: Record<string, unknown>
  ): void;

  debug(message: string, meta?: Record<string, unknown>): void {
    this.log("debug", message, this.enrichMeta(meta));
  }

  info(message: string, meta?: Record<string, unknown>): void {
    this.log("info", message, this.enrichMeta(meta));
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.log("warn", message, this.enrichMeta(meta));
  }

  error(message: string, meta?: Record<string, unknown>): void {
    this.log("error", message, this.enrichMeta(meta));
  }

  private enrichMeta(meta?: Record<string, unknown>): Record<string, unknown> {
    return {
      ...meta,
      service: this.config.serviceName,
      env: this.config.env,
      version: this.config.version,
      timestamp: new Date().toISOString(),
    };
  }
}
