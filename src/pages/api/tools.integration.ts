import { describe, expect, it } from "vitest";

import { GET } from "@/pages/api/tools";

describe("GET /api/tools", () => {
  it("returns localized paginated tool results with cache headers", async () => {
    const response = await GET({
      request: new Request(
        "https://tools.0png.dev/api/tools?locale=zh-Hant&featured=true&page=1&limit=2",
      ),
    } as never);

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    );

    await expect(response.json()).resolves.toMatchObject({
      data: {
        items: [
          {
            category: {
              id: "developer",
              name: "開發者",
            },
            id: "json-formatter",
            name: "JSON Formatter",
            url: "/zh-tw/json-formatter/",
          },
          {
            id: "base64-encode-decode",
            url: "/zh-tw/base64-encode-decode/",
          },
        ],
        locale: "zh-Hant",
        page: 1,
        pageSize: 2,
        totalItems: 3,
        totalPages: 2,
      },
    });
  });

  it("supports stable sorting and status filtering", async () => {
    const response = await GET({
      request: new Request(
        "https://tools.0png.dev/api/tools?locale=en&status=beta&sort=name",
      ),
    } as never);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        items: [],
        locale: "en",
        totalItems: 0,
        totalPages: 0,
      },
    });
  });

  it("supports search-driven pagination from the directory endpoint", async () => {
    const response = await GET({
      request: new Request(
        "https://tools.0png.dev/api/tools?locale=en&q=developer&page=1&limit=2",
      ),
    } as never);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      data: {
        items: [
          {
            id: "json-formatter",
          },
          {
            id: "base64-encode-decode",
          },
        ],
        locale: "en",
        page: 1,
        pageSize: 2,
        totalItems: 3,
        totalPages: 2,
      },
    });
  });

  it("rejects invalid query values and enforces server limits", async () => {
    const invalidResponse = await GET({
      request: new Request(
        "https://tools.0png.dev/api/tools?locale=en&category=invalid",
      ),
    } as never);

    expect(invalidResponse.status).toBe(400);

    const limitedResponse = await GET({
      request: new Request(
        "https://tools.0png.dev/api/tools?locale=en&limit=25",
      ),
    } as never);

    expect(limitedResponse.status).toBe(400);
  });
});
