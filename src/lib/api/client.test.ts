import { describe, expect, it, vi } from "vitest";

import { type ApiClientError, createApiClient } from "@/lib/api/client";

describe("api client", () => {
  it("retries a GET request once on 5xx and returns typed data", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: {
              code: "INTERNAL_ERROR",
              message: "Something went wrong.",
            },
            requestId: "req-1",
          }),
          { status: 500 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            data: {
              items: [],
              limit: 8,
              locale: "en",
              query: "json",
              totalItems: 0,
            },
            requestId: "req-2",
          }),
          { status: 200 },
        ),
      );

    const client = createApiClient({
      fetch: fetchMock,
      locale: "en",
    });

    await expect(
      client.searchTools({
        q: "json",
      }),
    ).resolves.toMatchObject({
      locale: "en",
      query: "json",
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("maps server error codes to localized client messages", async () => {
    const client = createApiClient({
      fetch: vi.fn<typeof fetch>().mockResolvedValue(
        new Response(
          JSON.stringify({
            error: {
              code: "INVALID_QUERY",
              message: "The request query is invalid.",
            },
            requestId: "req-err",
          }),
          { status: 400 },
        ),
      ),
      locale: "zh-TW",
    });

    await expect(
      client.getTools({
        limit: 0,
      }),
    ).rejects.toMatchObject({
      code: "INVALID_QUERY",
      message: "查詢參數無效。",
      status: 400,
    } satisfies Partial<ApiClientError>);
  });

  it("aborts stale search requests before sending the next one", async () => {
    let firstSignal: AbortSignal | undefined;
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockImplementationOnce(async (_input, init) => {
        firstSignal = init?.signal ?? undefined;

        return new Promise<Response>((_, reject) => {
          init?.signal?.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          });
        });
      })
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            data: {
              items: [],
              limit: 8,
              locale: "en",
              query: "json formatter",
              totalItems: 0,
            },
            requestId: "req-2",
          }),
          { status: 200 },
        ),
      );

    const client = createApiClient({
      fetch: fetchMock,
      locale: "en",
    });

    const firstSearch = client.searchTools({ q: "json" });
    const secondSearch = client.searchTools({ q: "json formatter" });

    await expect(firstSearch).rejects.toThrowError(/Aborted/);
    await expect(secondSearch).resolves.toMatchObject({
      query: "json formatter",
    });
    expect(firstSignal?.aborted ?? false).toBe(true);
  });
});
