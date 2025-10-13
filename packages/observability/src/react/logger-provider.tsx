import type { Logger } from "@bloombudget/definitions/types/logger";
import type { PropsWithChildren } from "react";
import { createContext, useContext } from "react";

const LoggerContext = createContext<Logger | null>(null);

export function LoggerProvider({
  children,
  logger,
}: PropsWithChildren<{ logger: Logger }>) {
  return (
    <LoggerContext.Provider value={logger}>{children}</LoggerContext.Provider>
  );
}

export function useLogger() {
  const logger = useContext(LoggerContext);

  if (!logger) {
    throw new Error("useLogger must be used within a LoggerProvider");
  }

  return logger;
}
