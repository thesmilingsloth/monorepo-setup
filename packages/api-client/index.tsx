import type { HttpClient as HttpClientInterface } from "@bloombudget/definitions/types/http";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { HttpClientProvider } from "./providers/http-client";
import { ServicesProvider } from "./providers/services";

type ApiClientProviderProps = React.PropsWithChildren<{
  httpClient: HttpClientInterface;
}>;

const queryClient = new QueryClient();

export function ApiClientProvider({
  children,
  httpClient,
}: ApiClientProviderProps): React.ReactNode {
  return (
    <HttpClientProvider httpClient={httpClient}>
      <ServicesProvider>
        <QueryClientProvider client={queryClient}>
          {children}

          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ServicesProvider>
    </HttpClientProvider>
  );
}
