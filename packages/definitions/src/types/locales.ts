import type { LOCALE } from "@/constants/locales";

export type Locale = (typeof LOCALE)[keyof typeof LOCALE];
