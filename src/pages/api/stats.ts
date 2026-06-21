import type { APIRoute } from "astro";

import {
  API_NO_STORE_CACHE,
  type ApiContext,
  createApiContext,
  jsonError,
  jsonSuccess,
  toApiError,
} from "@/lib/api/common";
import { buildStatsResponse, getStatsKv } from "@/lib/api/stats";

const STATS_CACHE_CONTROL =
  "public, max-age=0, s-maxage=900, stale-while-revalidate=3600";

export const GET: APIRoute = async ({ locals, request }) => {
  let context: ApiContext = {
    locale: "en",
    requestId: crypto.randomUUID(),
  };

  try {
    context = createApiContext(request);

    const stats = await buildStatsResponse(getStatsKv(locals));

    return jsonSuccess(stats, context, {
      headers: {
        "Cache-Control":
          stats.updatedAt === null ? API_NO_STORE_CACHE : STATS_CACHE_CONTROL,
      },
    });
  } catch (error) {
    return jsonError(toApiError(error), context);
  }
};
