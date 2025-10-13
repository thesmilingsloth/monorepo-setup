import { dotenv as core } from "@bloombudget/next-config/dotenv";
import { createEnv } from "@t3-oss/env-nextjs";

export const dotenv = createEnv({
  extends: [core()],

  server: {},

  client: {},

  runtimeEnv: {},
});
