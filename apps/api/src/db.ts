import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "shared";
import { env } from "./env";

// Create postgres connection pool
const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 20,
});

// Create drizzle instance
export const db = drizzle(pool, { schema });

export type Database = typeof db;
