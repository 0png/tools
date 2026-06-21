import {
  isApiLocale,
  type ApiLocale,
  type ToolStatus,
} from "@/lib/tools/metadata";

export const API_BODY_LIMIT_BYTES = 16 * 1024;
export const API_DEFAULT_GET_CACHE =
  "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
export const API_NO_STORE_CACHE = "no-store";

const safeMessages: Record<ApiLocale, Record<ApiErrorCode, string>> = {
  en: {
    BAD_JSON: "The request body must be valid JSON.",
    INTERNAL_ERROR: "Something went wrong. Please try again later.",
    INVALID_BODY: "The request body is invalid.",
    INVALID_CONTENT_TYPE: "Content-Type must be application/json.",
    INVALID_LOCALE: "The locale parameter is invalid.",
    INVALID_QUERY: "The request query is invalid.",
    PAYLOAD_TOO_LARGE: "The request body is too large.",
  },
  "zh-Hant": {
    BAD_JSON: "請求內容必須是有效的 JSON。",
    INTERNAL_ERROR: "系統發生錯誤，請稍後再試。",
    INVALID_BODY: "請求內容格式不正確。",
    INVALID_CONTENT_TYPE: "Content-Type 必須是 application/json。",
    INVALID_LOCALE: "locale 參數無效。",
    INVALID_QUERY: "查詢參數無效。",
    PAYLOAD_TOO_LARGE: "請求內容超過大小限制。",
  },
};

export type ApiErrorCode =
  | "BAD_JSON"
  | "INTERNAL_ERROR"
  | "INVALID_BODY"
  | "INVALID_CONTENT_TYPE"
  | "INVALID_LOCALE"
  | "INVALID_QUERY"
  | "PAYLOAD_TOO_LARGE";

export type ApiSuccessEnvelope<T> = {
  data: T;
  requestId: string;
};

export type ApiErrorEnvelope = {
  error: {
    code: ApiErrorCode;
    message: string;
  };
  requestId: string;
};

export type ApiContext = {
  locale: ApiLocale;
  requestId: string;
};

export class ApiError extends Error {
  public readonly code: ApiErrorCode;
  public readonly status: number;

  public constructor(code: ApiErrorCode, status: number) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

export function createApiContext(request: Request): ApiContext {
  return {
    locale: resolveApiLocale(
      new URL(request.url).searchParams.get("locale") ?? undefined,
    ),
    requestId: crypto.randomUUID(),
  };
}

export function resolveApiLocale(value: string | undefined): ApiLocale {
  if (value && isApiLocale(value)) {
    return value;
  }

  if (!value) {
    return "en";
  }

  throw new ApiError("INVALID_LOCALE", 400);
}

export function parseBooleanParam(
  value: string | null,
  _fieldName: string,
): boolean | undefined {
  if (value === null) {
    return undefined;
  }

  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  throw new ApiError("INVALID_QUERY", 400);
}

export function parsePositiveIntegerParam(
  value: string | null,
  {
    defaultValue,
    fieldName: _fieldName,
    max,
    min = 1,
  }: {
    defaultValue?: number;
    fieldName: string;
    max?: number;
    min?: number;
  },
): number {
  if (value === null || value === "") {
    if (defaultValue !== undefined) {
      return defaultValue;
    }

    throw new ApiError("INVALID_QUERY", 400);
  }

  const parsedValue = Number(value);

  if (
    !Number.isInteger(parsedValue) ||
    parsedValue < min ||
    (max !== undefined && parsedValue > max)
  ) {
    throw new ApiError("INVALID_QUERY", 400);
  }

  return parsedValue;
}

export function parseStatusParam(
  value: string | null,
  allowedStatuses: readonly ToolStatus[],
): ToolStatus | undefined {
  if (value === null) {
    return undefined;
  }

  if (allowedStatuses.includes(value as ToolStatus)) {
    return value as ToolStatus;
  }

  throw new ApiError("INVALID_QUERY", 400);
}

export async function readJsonBody<T>(
  request: Request,
  maxBytes = API_BODY_LIMIT_BYTES,
): Promise<T> {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.toLowerCase().startsWith("application/json")) {
    throw new ApiError("INVALID_CONTENT_TYPE", 415);
  }

  const bodyText = await request.text();
  const bodyBytes = new TextEncoder().encode(bodyText).byteLength;

  if (bodyBytes > maxBytes) {
    throw new ApiError("PAYLOAD_TOO_LARGE", 413);
  }

  try {
    return JSON.parse(bodyText) as T;
  } catch {
    throw new ApiError("BAD_JSON", 400);
  }
}

export function jsonSuccess<T>(
  data: T,
  context: ApiContext,
  init: ResponseInit = {},
): Response {
  return jsonResponse<ApiSuccessEnvelope<T>>(
    {
      data,
      requestId: context.requestId,
    },
    context,
    init,
  );
}

export function jsonError(
  error: ApiError,
  context: ApiContext,
  init: ResponseInit = {},
): Response {
  return jsonResponse<ApiErrorEnvelope>(
    {
      error: {
        code: error.code,
        message: safeMessages[context.locale][error.code],
      },
      requestId: context.requestId,
    },
    context,
    {
      ...init,
      headers: {
        ...Object.fromEntries(new Headers(init.headers).entries()),
        "Cache-Control": API_NO_STORE_CACHE,
      },
      status: init.status ?? error.status,
    },
  );
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  return new ApiError("INTERNAL_ERROR", 500);
}

function jsonResponse<T>(
  payload: T,
  context: ApiContext,
  init: ResponseInit,
): Response {
  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("X-Request-Id", context.requestId);

  if (!headers.has("Cache-Control")) {
    headers.set("Cache-Control", API_NO_STORE_CACHE);
  }

  return new Response(JSON.stringify(payload), {
    ...init,
    headers,
  });
}
