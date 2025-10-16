// import { authMiddleware } from "@repo/auth/middleware";
import { internationalizationMiddleware } from "@bloombudget/internationalization/middleware";
// import { secure } from "@repo/security";
// import {
//   noseconeOptions,
//   noseconeOptionsWithToolbar,
//   securityMiddleware,
// } from "@repo/security/middleware";
import { createNEMO } from "@rescale/nemo";
import type { NextFetchEvent, NextRequest } from "next/server";

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api)(.*)",
  ],
  runtime: "nodejs",
};

// Compose middlewares with Nemo
const composedMiddleware = createNEMO(
  {},
  {
    before: [internationalizationMiddleware],
  }
);

export function middleware(request: NextRequest, event: NextFetchEvent) {
  return composedMiddleware(request, event);
}
