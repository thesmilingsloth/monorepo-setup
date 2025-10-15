export const DEFAULT_API_TIMEOUT = 10_000;

/**
 * @readonly
 * Used to map api response with query cache keys
 */
export const QUERY_CACHE_KEYS = {
  AUTH: {
    ME: "auth:me",
  },
} as const;

/**
 * @readonly
 * Used to debug mutations during development
 */
export const MUTATION_KEYS = {
  AUTH: {
    LOGIN: "auth:login",
  },
} as const;
