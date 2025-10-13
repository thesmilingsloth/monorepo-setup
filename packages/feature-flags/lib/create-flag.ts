import type { Flag } from "flags/next";
import { flag } from "flags/next";

function createFlag(key: string, userId: string): Flag<boolean> {
  return flag({
    key,
    defaultValue: false,
    decide() {
      if (!userId) {
        return this.defaultValue as boolean;
      }

      // TODO: Implement this when we have analytics
      //       const isEnabled = await analytics.isFeatureEnabled(key, userId);
      //
      //       return isEnabled ?? (this.defaultValue as boolean);

      return this.defaultValue as boolean;
    },
  });
}

export function checkFlag(key: string, userId: string): Promise<boolean> {
  const flagFn = createFlag(key, userId);

  return flagFn();
}
