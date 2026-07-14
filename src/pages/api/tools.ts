import type { APIRoute } from "astro";

import {
  API_DEFAULT_GET_CACHE,
  ApiError,
  type ApiContext,
  createApiContext,
  jsonError,
  jsonSuccess,
  parseBooleanParam,
  parsePositiveIntegerParam,
  toApiError,
} from "@/lib/api/common";
import { isToolListSort, listTools } from "@/lib/tools/catalog";
import {
  isToolCategoryId,
  isPublicToolStatus,
  publicToolStatuses,
  type PublicToolStatus,
  type ToolCategoryId,
} from "@/lib/tools/metadata";

const TOOL_DIRECTORY_LIMIT_MAX = 24;
const TOOL_DIRECTORY_LIMIT_DEFAULT = 12;

export const GET: APIRoute = async ({ request }) => {
  let context: ApiContext = {
    locale: "en" as const,
    requestId: crypto.randomUUID(),
  };

  try {
    context = createApiContext(request);

    const url = new URL(request.url);
    const category = parseCategoryParam(url.searchParams.get("category"));
    const featured = parseBooleanParam(
      url.searchParams.get("featured"),
      "featured",
    );
    const page = parsePositiveIntegerParam(url.searchParams.get("page"), {
      defaultValue: 1,
      fieldName: "page",
    });
    const limit = parsePositiveIntegerParam(url.searchParams.get("limit"), {
      defaultValue: TOOL_DIRECTORY_LIMIT_DEFAULT,
      fieldName: "limit",
      max: TOOL_DIRECTORY_LIMIT_MAX,
    });
    const query = parseSearchQueryParam(url.searchParams.get("q"));
    const sort = parseSortParam(url.searchParams.get("sort"));
    const status = parsePublicStatusParam(url.searchParams.get("status"));

    return jsonSuccess(
      listTools({
        category,
        featured,
        limit,
        locale: context.locale,
        page,
        query,
        sort,
        status,
      }),
      context,
      {
        headers: {
          "Cache-Control": API_DEFAULT_GET_CACHE,
        },
      },
    );
  } catch (error) {
    return jsonError(toApiError(error), context);
  }
};

function parseCategoryParam(value: string | null): ToolCategoryId | undefined {
  if (value === null) {
    return undefined;
  }

  if (isToolCategoryId(value)) {
    return value;
  }

  throw new ApiError("INVALID_QUERY", 400);
}

function parseSortParam(value: string | null) {
  if (value === null) {
    return "sortOrder" as const;
  }

  if (isToolListSort(value)) {
    return value;
  }

  throw new ApiError("INVALID_QUERY", 400);
}

function parsePublicStatusParam(
  value: string | null,
): PublicToolStatus | undefined {
  if (value === null) {
    return undefined;
  }

  if (isPublicToolStatus(value) && publicToolStatuses.includes(value)) {
    return value;
  }

  throw new ApiError("INVALID_QUERY", 400);
}

function parseSearchQueryParam(value: string | null): string | undefined {
  if (value === null) {
    return undefined;
  }

  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return undefined;
  }

  if (trimmedValue.length > 100) {
    throw new ApiError("INVALID_QUERY", 400);
  }

  return trimmedValue;
}
