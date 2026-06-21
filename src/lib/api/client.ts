import { getApiLocale, type Locale } from "@/i18n/site";
import type {
  ApiErrorCode,
  ApiErrorEnvelope,
  ApiSuccessEnvelope,
} from "@/lib/api/common";
import type {
  ApiResponseMap,
  ToolListQuery,
  ToolSearchQuery,
  TrackUseRequest,
} from "@/lib/api/contracts";

type ClientLocale = Locale;
type ApiClientFetch = typeof fetch;
type RequestMethod = "GET" | "POST";

type RequestOptions = {
  body?: unknown;
  query?: Record<string, boolean | number | string | undefined>;
  retry?: number;
  signal?: AbortSignal;
  timeoutMs?: number;
};

type ApiClientOptions = {
  baseUrl?: string;
  fetch?: ApiClientFetch;
  locale: ClientLocale;
};

type ToolClientMethods = {
  getStats(signal?: AbortSignal): Promise<ApiResponseMap["stats"]>;
  getTools(
    query?: ToolListQuery,
    signal?: AbortSignal,
  ): Promise<ApiResponseMap["tools"]>;
  searchTools(query: ToolSearchQuery): Promise<ApiResponseMap["search"]>;
  trackUse(
    payload: TrackUseRequest,
    signal?: AbortSignal,
  ): Promise<ApiResponseMap["trackUse"]>;
};

const DEFAULT_GET_TIMEOUT_MS = 4_000;
const DEFAULT_POST_TIMEOUT_MS = 8_000;

const localizedClientMessages: Record<
  ClientLocale,
  Record<ApiClientErrorCode, string>
> = {
  en: {
    BAD_JSON: "The server returned malformed JSON.",
    INTERNAL_ERROR: "Something went wrong. Please try again later.",
    INVALID_BODY: "The request payload is invalid.",
    INVALID_CONTENT_TYPE: "The request content type is invalid.",
    INVALID_LOCALE: "The selected locale is invalid.",
    INVALID_QUERY: "The request parameters are invalid.",
    NETWORK_ERROR: "Network request failed. Please try again.",
    PAYLOAD_TOO_LARGE: "The request payload is too large.",
    TIMEOUT: "The request timed out. Please try again.",
    UNKNOWN_ERROR: "Something went wrong. Please try again later.",
  },
  "zh-TW": {
    BAD_JSON: "伺服器回傳了無效的 JSON。",
    INTERNAL_ERROR: "系統發生錯誤，請稍後再試。",
    INVALID_BODY: "請求內容格式不正確。",
    INVALID_CONTENT_TYPE: "請求內容類型不正確。",
    INVALID_LOCALE: "語言參數無效。",
    INVALID_QUERY: "查詢參數無效。",
    NETWORK_ERROR: "網路請求失敗，請稍後再試。",
    PAYLOAD_TOO_LARGE: "請求內容過大。",
    TIMEOUT: "請求逾時，請稍後再試。",
    UNKNOWN_ERROR: "系統發生錯誤，請稍後再試。",
  },
};

export type ApiClientErrorCode =
  | ApiErrorCode
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "UNKNOWN_ERROR";

export class ApiClientError extends Error {
  public readonly code: ApiClientErrorCode;
  public readonly retryable: boolean;
  public readonly status: number | null;

  public constructor(
    code: ApiClientErrorCode,
    message: string,
    {
      retryable,
      status,
    }: {
      retryable: boolean;
      status: number | null;
    },
  ) {
    super(message);
    this.code = code;
    this.retryable = retryable;
    this.status = status;
  }
}

export function createApiClient(options: ApiClientOptions): ToolClientMethods {
  const baseUrl = options.baseUrl ?? "";
  const fetchImpl = options.fetch ?? fetch;
  const apiLocale = getApiLocale(options.locale);
  let activeSearchController: AbortController | null = null;

  return {
    async getStats(signal) {
      return request<ApiResponseMap["stats"]>(fetchImpl, {
        baseUrl,
        locale: options.locale,
        method: "GET",
        path: "/api/stats",
        query: {
          locale: apiLocale,
        },
        retry: 1,
        signal,
        timeoutMs: DEFAULT_GET_TIMEOUT_MS,
      });
    },
    async getTools(query = {}, signal) {
      return request<ApiResponseMap["tools"]>(fetchImpl, {
        baseUrl,
        locale: options.locale,
        method: "GET",
        path: "/api/tools",
        query: {
          ...query,
          locale: query.locale ?? apiLocale,
        },
        retry: 1,
        signal,
        timeoutMs: DEFAULT_GET_TIMEOUT_MS,
      });
    },
    async searchTools(query) {
      activeSearchController?.abort();
      activeSearchController = new AbortController();

      try {
        return await request<ApiResponseMap["search"]>(fetchImpl, {
          baseUrl,
          locale: options.locale,
          method: "GET",
          path: "/api/search",
          query: {
            ...query,
            locale: query.locale ?? apiLocale,
          },
          retry: 1,
          signal: activeSearchController.signal,
          timeoutMs: DEFAULT_GET_TIMEOUT_MS,
        });
      } finally {
        if (activeSearchController?.signal.aborted !== false) {
          activeSearchController = null;
        }
      }
    },
    async trackUse(payload, signal) {
      return request<ApiResponseMap["trackUse"]>(fetchImpl, {
        baseUrl,
        body: payload,
        locale: options.locale,
        method: "POST",
        path: "/api/track-use",
        retry: 0,
        signal,
        timeoutMs: DEFAULT_POST_TIMEOUT_MS,
      });
    },
  };
}

async function request<T>(
  fetchImpl: ApiClientFetch,
  options: {
    baseUrl: string;
    locale: ClientLocale;
    method: RequestMethod;
    path: string;
  } & RequestOptions,
): Promise<T> {
  const retries = options.retry ?? (options.method === "GET" ? 1 : 0);
  let attempt = 0;
  let lastError: unknown = null;

  while (attempt <= retries) {
    try {
      return await performRequest<T>(fetchImpl, options);
    } catch (error) {
      lastError = error;

      if (error instanceof DOMException && error.name === "AbortError") {
        throw error;
      }

      if (
        error instanceof ApiClientError &&
        (!error.retryable || attempt === retries)
      ) {
        throw error;
      }

      if (!(error instanceof ApiClientError) && attempt === retries) {
        throw toClientError(error, options.locale);
      }
    }

    attempt += 1;
  }

  throw toClientError(lastError, options.locale);
}

async function performRequest<T>(
  fetchImpl: ApiClientFetch,
  options: {
    baseUrl: string;
    locale: ClientLocale;
    method: RequestMethod;
    path: string;
  } & RequestOptions,
): Promise<T> {
  const { cleanup, signal } = createTimeoutSignal(
    options.signal,
    options.timeoutMs ?? DEFAULT_GET_TIMEOUT_MS,
  );

  try {
    const response = await fetchImpl(
      buildUrl(options.baseUrl, options.path, options.query),
      {
        body:
          options.body === undefined ? undefined : JSON.stringify(options.body),
        headers:
          options.body === undefined
            ? undefined
            : {
                "Content-Type": "application/json",
              },
        method: options.method,
        signal,
      },
    );

    const payload = (await response.json()) as
      | ApiErrorEnvelope
      | ApiSuccessEnvelope<T>;

    if (!response.ok) {
      throw createResponseError(
        payload as ApiErrorEnvelope,
        options.locale,
        response.status,
      );
    }

    return (payload as ApiSuccessEnvelope<T>).data;
  } catch (error) {
    if (
      error instanceof ApiClientError ||
      (error instanceof DOMException && error.name === "AbortError")
    ) {
      throw error;
    }

    throw toClientError(error, options.locale);
  } finally {
    cleanup();
  }
}

function createResponseError(
  payload: ApiErrorEnvelope,
  locale: ClientLocale,
  status: number,
): ApiClientError {
  const code = payload.error?.code ?? "UNKNOWN_ERROR";

  return new ApiClientError(code, localizedClientMessages[locale][code], {
    retryable: status >= 500,
    status,
  });
}

function toClientError(error: unknown, locale: ClientLocale): ApiClientError {
  if (error instanceof ApiClientError) {
    return error;
  }

  if (error instanceof Error && error.name === "TimeoutError") {
    return new ApiClientError(
      "TIMEOUT",
      localizedClientMessages[locale].TIMEOUT,
      {
        retryable: true,
        status: null,
      },
    );
  }

  return new ApiClientError(
    "NETWORK_ERROR",
    localizedClientMessages[locale].NETWORK_ERROR,
    {
      retryable: true,
      status: null,
    },
  );
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, boolean | number | string | undefined>,
): string {
  const url = new URL(path, baseUrl || "https://tools.0png.dev");

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined) {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  if (!baseUrl) {
    return `${url.pathname}${url.search}`;
  }

  return url.toString();
}

function createTimeoutSignal(
  parentSignal: AbortSignal | undefined,
  timeoutMs: number,
): {
  cleanup: () => void;
  signal: AbortSignal;
} {
  const controller = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | null = setTimeout(() => {
    controller.abort(new Error("TimeoutError"));
  }, timeoutMs);

  const onAbort = () => {
    controller.abort();
  };

  parentSignal?.addEventListener("abort", onAbort, { once: true });

  return {
    cleanup: () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }

      parentSignal?.removeEventListener("abort", onAbort);
    },
    signal: controller.signal,
  };
}
