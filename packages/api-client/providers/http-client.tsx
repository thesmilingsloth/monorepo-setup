"use client";

import type { HttpClient as HttpClientInterface } from "@bloombudget/definitions/types/http";
import { createContext, useContext } from "react";

type HttpClientProviderProps = React.PropsWithChildren<{
  httpClient: HttpClientInterface;
}>;

const HttpClientContext = createContext<HttpClientInterface | null>(null);

export function HttpClientProvider({
  children,
  httpClient,
}: HttpClientProviderProps): React.ReactNode {
  return (
    <HttpClientContext.Provider value={httpClient}>
      {children}
    </HttpClientContext.Provider>
  );
}

export function useHttpClient(): HttpClientInterface {
  const context = useContext(HttpClientContext);

  if (!context) {
    throw new Error("'useHttpClient' must be used within a HttpClientProvider");
  }

  return context;
}
