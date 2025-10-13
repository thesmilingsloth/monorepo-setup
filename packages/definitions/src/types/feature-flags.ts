import type { FEATURE_FLAG } from "@/constants/feature-flags";

export type FeatureFlag = (typeof FEATURE_FLAG)[keyof typeof FEATURE_FLAG];
