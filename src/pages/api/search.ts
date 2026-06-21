import type { APIRoute } from "astro";

import {
  ApiError,
  type ApiContext,
  createApiContext,
  jsonError,
  jsonSuccess,
  parsePositiveIntegerParam,
  toApiError,
} from "@/lib/api/common";
import { normalizeSearchText, searchTools } from "@/lib/tools/catalog";
import { isToolCategoryId, type ToolCategoryId } from "@/lib/tools/metadata";

const SEARCH_CACHE_CONTROL =
  "public, max-age=0, s-maxage=300, stale-while-revalidate=3600";
const SEARCH_LIMIT_DEFAULT = 8;
const SEARCH_LIMIT_MAX = 24;

export const GET: APIRoute = async ({ request }) => {
  let context: ApiContext = {
    locale: "en" as const,
    requestId: crypto.randomUUID(),
  };

  try {
    context = createApiContext(request);

    const url = new URL(request.url);
    const rawQuery = url.searchParams.get("q");

    if (!rawQuery || !normalizeSearchText(rawQuery)) {
      throw new ApiError("INVALID_QUERY", 400);
    }

    const category = parseCategoryParam(url.searchParams.get("category"));
    const limit = parsePositiveIntegerParam(url.searchParams.get("limit"), {
      defaultValue: SEARCH_LIMIT_DEFAULT,
      fieldName: "limit",
      max: SEARCH_LIMIT_MAX,
    });

    return jsonSuccess(
      searchTools({
        category,
        limit,
        locale: context.locale,
        query: rawQuery,
      }),
      context,
      {
        headers: {
          "Cache-Control": SEARCH_CACHE_CONTROL,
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
