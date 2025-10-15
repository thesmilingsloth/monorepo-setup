import { DEFAULT_API_TIMEOUT } from "@bloombudget/definitions/constants/services";
import type { AnalyticsInterface } from "@bloombudget/definitions/types/analytics";
import type { HttpClientInterface } from "@bloombudget/definitions/types/http";
import type { LoggerInterface } from "@bloombudget/definitions/types/logger";
import { AxiosHttpClient } from "@/core/adapters/axios-http-client";

let httpClient: HttpClientInterface;

export function createDefaultHttpClient(
  baseURL: string,
  options?: {
    logger?: LoggerInterface;
    analytics?: AnalyticsInterface;
  }
): HttpClientInterface {
  if (!httpClient) {
    httpClient = new AxiosHttpClient(
      baseURL,
      {
        timeout: DEFAULT_API_TIMEOUT,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      },
      options
    );
  }

  return httpClient;
}
