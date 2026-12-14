import { describe, expect, it } from "vitest";
import { readServerEnv } from "@/server/config/env";

describe("readServerEnv", () => {
  it("accepts a PostgreSQL URL", () => {
    const url = "postgresql://local:password@db:5432/securo_dev";
    expect(readServerEnv({ DATABASE_URL: url })).toEqual({ DATABASE_URL: url });
  });

  it.each([{}, { DATABASE_URL: "not-a-url" }, { DATABASE_URL: "https://db" }])(
    "rejects an invalid configuration",
    (env) => expect(() => readServerEnv(env)).toThrow("DATABASE_URL ausente ou inválida."),
  );
});
