import "server-only";

import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "shared";
import superjson from "superjson";
import { env } from "~/env";

// Server-side tRPC client - calls the Fastify backend
export const api = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${env.API_URL}/trpc`,
      transformer: superjson,
      headers: {
        "x-trpc-source": "nextjs-rsc",
      },
    }),
  ],
});

// Simple passthrough since we're always using Fastify
export const HydrateClient = ({ children }: { children: React.ReactNode }) =>
  children;
