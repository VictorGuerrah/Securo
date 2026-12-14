import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { readServerEnv } from "@/server/config/env";

const globalForDb = globalThis as typeof globalThis & { securoDevPool?: Pool };
let pool: Pool | undefined;

function getPool() {
  if (pool) return pool;
  if (globalForDb.securoDevPool) return globalForDb.securoDevPool;

  pool = new Pool({
    connectionString: readServerEnv(process.env).DATABASE_URL,
    connectionTimeoutMillis: 1000,
    statement_timeout: 1000,
    query_timeout: 1500,
  });
  pool.on("error", () => console.error("Conexão ociosa com o PostgreSQL perdida."));
  if (process.env.NODE_ENV === "development") globalForDb.securoDevPool = pool;
  return pool;
}

export function getDb() {
  return drizzle(getPool());
}
