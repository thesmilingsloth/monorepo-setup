import type {
  HttpClient as HttpClientInterface,
  HttpRequestConfig,
  HttpResponse,
} from "@bloombudget/definitions/types/http";
import type { Logger } from "@bloombudget/definitions/types/logger";

export type HttpClientOptions = {
  logger?: Logger;
};

export abstract class HttpClient implements HttpClientInterface {
  protected authToken: string | null = null;
  protected readonly logger?: Logger;

  constructor(options?: HttpClientOptions) {
    this.logger = options?.logger;
  }

  abstract get<T = unknown>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>>;

  abstract post<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>>;

  abstract put<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>>;

  abstract patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>>;

  abstract delete<T = unknown>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>>;

  getAuthToken(): string | null {
    return this.authToken;
  }

  setAuthToken(token: string | null): void {
    this.authToken = token;
  }
}
