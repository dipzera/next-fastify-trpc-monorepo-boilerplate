import cors from "@fastify/cors";
import { fastifyTRPCPlugin } from "@trpc/server/adapters/fastify";
import Fastify from "fastify";
import { appRouter } from "shared";
import { db } from "./db";
import { env } from "./env";

const server = Fastify({
  maxParamLength: 5000,
  logger: true,
});

await server.register(cors, {
  origin: true,
});

await server.register(fastifyTRPCPlugin, {
  prefix: "/trpc",
  trpcOptions: {
    router: appRouter,
    createContext: () => ({
      db,
    }),
  },
});

const start = async () => {
  try {
    await server.listen({ port: env.API_PORT });
    console.log(`Server listening port: ${env.API_PORT}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
