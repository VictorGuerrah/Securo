import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/health/route";

const { execute } = vi.hoisted(() => ({ execute: vi.fn() }));
vi.mock("@/server/db/client", () => ({ getDb: () => ({ execute }) }));

beforeEach(() => {
  execute.mockReset();
});

it("returns 200 after executing a database query", async () => {
  execute.mockResolvedValueOnce(undefined);
  const response = await GET();

  expect(execute).toHaveBeenCalledOnce();
  expect(response.status).toBe(200);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(await response.json()).toEqual({ status: "ok" });
});

it("returns 503 without leaking the database error and recovers on the next request", async () => {
  execute.mockRejectedValueOnce(new Error("Private connection details"));
  execute.mockResolvedValueOnce(undefined);

  const response = await GET();
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ status: "unavailable" });
  expect((await GET()).status).toBe(200);
});
