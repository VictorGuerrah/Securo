import { z } from "zod";

const databaseUrl = z.url({ protocol: /^postgres(ql)?$/ });

export function readServerEnv(env: Record<string, string | undefined>) {
  const result = databaseUrl.safeParse(env.DATABASE_URL);

  if (!result.success) {
    throw new Error("DATABASE_URL ausente ou inválida.");
  }

  return { DATABASE_URL: result.data };
}
