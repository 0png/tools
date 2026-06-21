import { describe, expect, it } from "vitest";

import {
  API_DEFAULT_GET_CACHE,
  API_NO_STORE_CACHE,
  ApiError,
  createApiContext,
  jsonError,
  jsonSuccess,
  parseBooleanParam,
  parsePositiveIntegerParam,
  parseStatusParam,
  readJsonBody,
  resolveApiLocale,
  toApiError,
} from "@/lib/api/common";

describe("api common helpers", () => {
  it("resolves locale and creates request ids", () => {
    expect(resolveApiLocale(undefined)).toBe("en");
    expect(resolveApiLocale("zh-Hant")).toBe("zh-Hant");
    expect(() => resolveApiLocale("zh-TW")).toThrow(ApiError);

    const context = createApiContext(
      new Request("https://tools.0png.dev/api/tools?locale=zh-Hant"),
    );

    expect(context.locale).toBe("zh-Hant");
    expect(context.requestId).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
  });

  it("parses common query values", () => {
    expect(parseBooleanParam("true", "featured")).toBe(true);
    expect(parseBooleanParam("false", "featured")).toBe(false);
    expect(parseBooleanParam(null, "featured")).toBeUndefined();
    expect(() => parseBooleanParam("yes", "featured")).toThrow(ApiError);

    expect(
      parsePositiveIntegerParam("8", {
        defaultValue: 4,
        fieldName: "limit",
        max: 12,
      }),
    ).toBe(8);
    expect(
      parsePositiveIntegerParam(null, {
        defaultValue: 4,
        fieldName: "limit",
        max: 12,
      }),
    ).toBe(4);
    expect(() =>
      parsePositiveIntegerParam("0", {
        fieldName: "page",
      }),
    ).toThrow(ApiError);

    expect(parseStatusParam("beta", ["available", "beta"])).toBe("beta");
    expect(parseStatusParam(null, ["available", "beta"])).toBeUndefined();
    expect(() => parseStatusParam("planned", ["available", "beta"])).toThrow(
      ApiError,
    );
  });

  it("reads JSON bodies with content-type and payload limits", async () => {
    await expect(
      readJsonBody<{ value: string }>(
        new Request("https://tools.0png.dev/api/test", {
          body: JSON.stringify({ value: "ok" }),
          headers: {
            "content-type": "application/json; charset=utf-8",
          },
          method: "POST",
        }),
      ),
    ).resolves.toEqual({ value: "ok" });

    await expect(
      readJsonBody(
        new Request("https://tools.0png.dev/api/test", {
          body: "plain text",
          headers: {
            "content-type": "text/plain",
          },
          method: "POST",
        }),
      ),
    ).rejects.toThrowError(ApiError);

    await expect(
      readJsonBody(
        new Request("https://tools.0png.dev/api/test", {
          body: '{"oops"',
          headers: {
            "content-type": "application/json",
          },
          method: "POST",
        }),
      ),
    ).rejects.toThrowError(ApiError);

    await expect(
      readJsonBody(
        new Request("https://tools.0png.dev/api/test", {
          body: JSON.stringify({ value: "123456" }),
          headers: {
            "content-type": "application/json",
          },
          method: "POST",
        }),
        4,
      ),
    ).rejects.toThrowError(ApiError);
  });

  it("builds consistent success and error envelopes", async () => {
    const context = {
      locale: "en" as const,
      requestId: "req-123",
    };

    const successResponse = jsonSuccess({ ok: true }, context, {
      headers: {
        "Cache-Control": API_DEFAULT_GET_CACHE,
      },
    });

    expect(successResponse.headers.get("cache-control")).toBe(
      API_DEFAULT_GET_CACHE,
    );
    expect(successResponse.headers.get("x-request-id")).toBe("req-123");
    await expect(successResponse.json()).resolves.toEqual({
      data: { ok: true },
      requestId: "req-123",
    });

    const errorResponse = jsonError(new ApiError("INVALID_QUERY", 400), {
      locale: "zh-Hant",
      requestId: "req-zh",
    });

    expect(errorResponse.headers.get("cache-control")).toBe(API_NO_STORE_CACHE);
    await expect(errorResponse.json()).resolves.toEqual({
      error: {
        code: "INVALID_QUERY",
        message: "查詢參數無效。",
      },
      requestId: "req-zh",
    });
  });

  it("converts unknown failures to safe internal errors", () => {
    expect(toApiError(new ApiError("INVALID_BODY", 400)).code).toBe(
      "INVALID_BODY",
    );
    expect(toApiError(new Error("boom")).code).toBe("INTERNAL_ERROR");
  });
});
