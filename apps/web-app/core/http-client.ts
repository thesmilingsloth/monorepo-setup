import { DEFAULT_API_TIMEOUT } from "@bloombudget/definitions/constants/services";
import type { Analytics } from "@bloombudget/definitions/types/analytics";
import type { HttpClient } from "@bloombudget/definitions/types/http";
import type { Logger } from "@bloombudget/definitions/types/logger";
import { AxiosHttpClient } from "@/core/adapters/axios-http-client";

let httpClient: HttpClient;

export function createDefaultHttpClient(
  baseURL: string,
  options?: {
    logger?: Logger;
    analytics?: Analytics;
  }
): HttpClient {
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
