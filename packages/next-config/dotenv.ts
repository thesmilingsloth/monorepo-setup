import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export function dotenv() {
  return createEnv({
    server: {
      ANALYZE: z.boolean().optional(),
    },
    client: {
      NEXT_PUBLIC_WEB_URL: z.url(),
      NEXT_PUBLIC_API_URL: z.url(),
    },
    runtimeEnv: {
      ANALYZE: process.env.ANALYZE,

      NEXT_PUBLIC_WEB_URL: process.env.NEXT_PUBLIC_WEB_URL,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    },
  });
}
