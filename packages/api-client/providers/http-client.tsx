import type { HttpClient } from "@bloombudget/definitions/types/http";
import { createContext, useContext } from "react";

type HttpClientProviderProps = React.PropsWithChildren<{
  httpClient: HttpClient;
}>;

const HttpClientContext = createContext<HttpClient | null>(null);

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

export function useHttpClient(): HttpClient {
  const context = useContext(HttpClientContext);

  if (!context) {
    throw new Error("'useHttpClient' must be used within a HttpClientProvider");
  }

  return context;
}
