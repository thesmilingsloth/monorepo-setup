import type { HttpClientOptions } from "@bloombudget/api-client/core/http-client";
import { HttpClient } from "@bloombudget/api-client/core/http-client";
import { HttpError } from "@bloombudget/api-client/core/http-error";
import { DEFAULT_API_TIMEOUT } from "@bloombudget/definitions/constants/services";
import type {
  HttpRequestConfig,
  HttpResponse,
} from "@bloombudget/definitions/types/http";
import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import axios from "axios";

export class AxiosHttpClient extends HttpClient {
  private readonly instance: AxiosInstance;

  constructor(
    baseURL: string,
    defaultConfig: HttpRequestConfig = {},
    options?: HttpClientOptions
  ) {
    super(options);
    this.instance = axios.create({
      baseURL,
      headers: defaultConfig.headers,
      timeout: defaultConfig.timeout ?? DEFAULT_API_TIMEOUT,
      params: defaultConfig.params,
    });

    this.initializeInterceptors();
  }

  private initializeInterceptors() {
    this.instance.interceptors.request.use((config) => {
      this.logger?.info(`API Request: ${config.method} ${config.url}`);

      return config;
    });

    this.instance.interceptors.response.use(
      (response) => {
        this.logger?.info(
          `API Response: ${response.config.method} ${response.config.url}`,
          { status: response.status }
        );

        return response;
      },
      (error: AxiosError) => {
        this.logger?.error(
          `API Error: ${error.config?.method} ${error.config?.url}`,
          {
            status: error.response?.status,
            message: error.message,
          }
        );

        const apiError = new HttpError(
          error.message,
          error.response?.status,
          error.code,
          error
        );

        return Promise.reject(apiError);
      }
    );
  }

  private adaptConfig(config?: HttpRequestConfig): AxiosRequestConfig {
    const adaptedConfig: AxiosRequestConfig = {
      headers: config?.headers,
      params: config?.params,
      timeout: config?.timeout,
    };

    if (this.authToken) {
      if (!adaptedConfig.headers) {
        adaptedConfig.headers = {};
      }

      adaptedConfig.headers.Authorization = `Bearer ${this.authToken}`;
    }

    return adaptedConfig;
  }

  private adaptResponse<T>(response: AxiosResponse<T>): HttpResponse<T> {
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers as Record<string, string>,
    };
  }

  async get<T = unknown>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>> {
    const response = await this.instance.get<T>(url, this.adaptConfig(config));

    return this.adaptResponse(response);
  }

  async post<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>> {
    const response = await this.instance.post<T>(
      url,
      data,
      this.adaptConfig(config)
    );

    return this.adaptResponse(response);
  }

  async put<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>> {
    const response = await this.instance.put<T>(
      url,
      data,
      this.adaptConfig(config)
    );

    return this.adaptResponse(response);
  }

  async patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>> {
    const response = await this.instance.patch<T>(
      url,
      data,
      this.adaptConfig(config)
    );

    return this.adaptResponse(response);
  }

  async delete<T = unknown>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<T>> {
    const response = await this.instance.delete<T>(
      url,
      this.adaptConfig(config)
    );

    return this.adaptResponse(response);
  }
}
