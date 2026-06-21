import { describe, expect, it } from "vitest";

import { GET } from "@/pages/api/stats";
import type { KvNamespaceLike } from "@/lib/api/runtime";

class MemoryKv implements KvNamespaceLike {
  private readonly store = new Map<string, string>();

  public async get(key: string): Promise<string | null>;
  public async get(key: string, type: "json"): Promise<unknown>;
  public async get(key: string, type?: "json"): Promise<unknown> {
    const value = this.store.get(key) ?? null;

    if (type === "json") {
      return value ? JSON.parse(value) : null;
    }

    return value;
  }

  public async put(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }
}

describe("GET /api/stats", () => {
  it("returns unavailable counters when KV is not configured", async () => {
    const response = await GET({
      locals: {},
      request: new Request("https://tools.0png.dev/api/stats?locale=en"),
    } as never);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        toolRequests: {
          reason: "not-configured",
          status: "unavailable",
        },
        tools: {
          status: "available",
          value: 3,
        },
        totalUses: {
          reason: "not-configured",
          status: "unavailable",
        },
        updatedAt: null,
      },
    });
  });

  it("returns honest counter values when KV is available", async () => {
    const kv = new MemoryKv();
    await kv.put("total_uses", "1280");
    await kv.put("request_count", "16");

    const response = await GET({
      locals: {
        runtime: {
          env: {
            STATS_KV: kv,
          },
        },
      },
      request: new Request("https://tools.0png.dev/api/stats?locale=zh-Hant"),
    } as never);

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
    );
    await expect(response.json()).resolves.toMatchObject({
      data: {
        toolRequests: {
          displayValue: "16",
          status: "available",
          value: 16,
        },
        totalUses: {
          displayValue: "1.3K",
          status: "available",
          value: 1280,
        },
      },
    });
  });

  it("falls back to unavailable without leaking counter internals", async () => {
    const kv = new MemoryKv();
    await kv.put("total_uses", "NaN");

    const response = await GET({
      locals: {
        runtime: {
          env: {
            STATS_KV: kv,
          },
        },
      },
      request: new Request("https://tools.0png.dev/api/stats?locale=en"),
    } as never);

    expect(response.status).toBe(200);
    const payload = await response.json();

    expect(payload).toMatchObject({
      data: {
        toolRequests: {
          reason: "kv-error",
          status: "unavailable",
        },
        totalUses: {
          reason: "kv-error",
          status: "unavailable",
        },
        updatedAt: null,
      },
    });
    expect(JSON.stringify(payload)).not.toContain("NaN");
    expect(JSON.stringify(payload)).not.toContain("Invalid counter value");
  });
});
