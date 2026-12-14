import { defineConfig } from "drizzle-kit";
import { readServerEnv } from "./src/server/config/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: readServerEnv(process.env).DATABASE_URL },
});
