import { describe, expect, it } from "vitest";

import { GET } from "@/pages/api/search";

describe("GET /api/search", () => {
  it("normalizes query text and ranks exact and prefix matches first", async () => {
    const response = await GET({
      request: new Request(
        "https://tools.0png.dev/api/search?locale=en&q=%20JSON!!!%20&limit=8",
      ),
    } as never);

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
    );

    await expect(response.json()).resolves.toMatchObject({
      data: {
        items: [
          {
            id: "json-formatter",
            name: "JSON Formatter",
          },
        ],
        limit: 8,
        locale: "en",
        query: "JSON!!!",
        totalItems: 1,
      },
    });
  });

  it("supports cross-language tags and category filters", async () => {
    const response = await GET({
      request: new Request(
        "https://tools.0png.dev/api/search?locale=zh-Hant&q=%E8%A7%A3%E7%A2%BC&category=developer&limit=8",
      ),
    } as never);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        items: [
          {
            id: "base64-encode-decode",
          },
        ],
        locale: "zh-Hant",
        totalItems: 1,
      },
    });
  });

  it("rejects blank or invalid queries", async () => {
    const blankResponse = await GET({
      request: new Request("https://tools.0png.dev/api/search?locale=en&q=%20"),
    } as never);

    expect(blankResponse.status).toBe(400);

    const invalidLimitResponse = await GET({
      request: new Request(
        "https://tools.0png.dev/api/search?locale=en&q=json&limit=30",
      ),
    } as never);

    expect(invalidLimitResponse.status).toBe(400);
  });
});
