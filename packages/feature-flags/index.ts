import { FEATURE_FLAG } from "@bloombudget/definitions/constants/feature-flags";
import { checkFlag } from "@/lib/create-flag";

export function enableBetaFeatures(userId: string) {
  return checkFlag(FEATURE_FLAG.ENABLE_BETA_FEATURES, userId);
}
