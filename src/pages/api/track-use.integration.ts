import { describe, expect, it } from "vitest";

import { POST } from "@/pages/api/track-use";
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

describe("POST /api/track-use", () => {
  it("returns unavailable when KV binding is missing", async () => {
    const response = await POST({
      locals: {},
      request: new Request("https://tools.0png.dev/api/track-use?locale=en", {
        body: JSON.stringify({
          eventVersion: 1,
          toolId: "json-formatter",
        }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      }),
    } as never);

    expect(response.status).toBe(202);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        accepted: true,
        outcome: {
          reason: "not-configured",
          status: "unavailable",
          toolId: "json-formatter",
        },
      },
    });
  });

  it("increments total and per-tool usage counters", async () => {
    const kv = new MemoryKv();

    const response = await POST({
      locals: {
        runtime: {
          env: {
            STATS_KV: kv,
          },
        },
      },
      request: new Request("https://tools.0png.dev/api/track-use?locale=en", {
        body: JSON.stringify({
          eventVersion: 1,
          toolId: "json-formatter",
        }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      }),
    } as never);

    expect(response.status).toBe(202);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        accepted: true,
        outcome: {
          status: "tracked",
          toolId: "json-formatter",
          toolUses: 1,
          totalUses: 1,
        },
      },
    });
  });

  it("ignores duplicate events inside the same coarse rate-limit window", async () => {
    const kv = new MemoryKv();
    const makeRequest = () =>
      POST({
        locals: {
          runtime: {
            env: {
              STATS_KV: kv,
            },
          },
        },
        request: new Request("https://tools.0png.dev/api/track-use?locale=en", {
          body: JSON.stringify({
            eventVersion: 1,
            toolId: "json-formatter",
          }),
          headers: {
            "cf-connecting-ip": "203.0.113.10",
            "content-type": "application/json",
          },
          method: "POST",
        }),
      } as never);

    const firstResponse = await makeRequest();
    const secondResponse = await makeRequest();

    await expect(firstResponse.json()).resolves.toMatchObject({
      data: {
        outcome: {
          status: "tracked",
        },
      },
    });
    await expect(secondResponse.json()).resolves.toMatchObject({
      data: {
        outcome: {
          status: "ignored",
          toolId: "json-formatter",
        },
      },
    });
  });

  it("rejects malformed payloads", async () => {
    const response = await POST({
      locals: {},
      request: new Request("https://tools.0png.dev/api/track-use?locale=en", {
        body: JSON.stringify({
          eventVersion: 0,
          toolId: "json-formatter",
        }),
        headers: {
          "content-type": "application/json",
        },
        method: "POST",
      }),
    } as never);

    expect(response.status).toBe(400);
  });

  it("rejects invalid content type before parsing", async () => {
    const response = await POST({
      locals: {},
      request: new Request("https://tools.0png.dev/api/track-use?locale=en", {
        body: "toolId=json-formatter",
        headers: {
          "content-type": "text/plain",
        },
        method: "POST",
      }),
    } as never);

    expect(response.status).toBe(415);
    await expect(response.json()).resolves.toMatchObject({
      error: {
        code: "INVALID_CONTENT_TYPE",
      },
    });
  });
});
