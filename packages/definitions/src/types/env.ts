import type { ENVIRONMENT } from "@/constants/env";

export type Environment = (typeof ENVIRONMENT)[keyof typeof ENVIRONMENT];
