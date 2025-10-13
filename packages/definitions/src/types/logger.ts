import type { LOG_LEVEL } from "@/constants/logger";

export type LogLevel = (typeof LOG_LEVEL)[keyof typeof LOG_LEVEL];

export interface Logger {
  log(level: LogLevel, message: string, meta?: Record<string, unknown>): void;

  debug(message: string, meta?: Record<string, unknown>): void;

  info(message: string, meta?: Record<string, unknown>): void;

  warn(message: string, meta?: Record<string, unknown>): void;

  error(message: string, meta?: Record<string, unknown>): void;
}
