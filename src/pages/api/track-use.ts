import type { APIRoute } from "astro";

import {
  type ApiContext,
  ApiError,
  createApiContext,
  jsonError,
  jsonSuccess,
  readJsonBody,
  toApiError,
} from "@/lib/api/common";
import {
  isValidTrackUseRequestBody,
  trackToolUse,
  getStatsKv,
} from "@/lib/api/stats";
import { getToolMetadataById } from "@/lib/tools/metadata";

export const POST: APIRoute = async ({ locals, request }) => {
  let context: ApiContext = {
    locale: "en",
    requestId: crypto.randomUUID(),
  };

  try {
    context = createApiContext(request);

    const payload = await readJsonBody<unknown>(request);

    if (!isValidTrackUseRequestBody(payload)) {
      throw new ApiError("INVALID_BODY", 400);
    }

    if (!getToolMetadataById(payload.toolId)) {
      throw new ApiError("INVALID_BODY", 400);
    }

    return jsonSuccess(
      await trackToolUse(getStatsKv(locals), request, payload),
      context,
      {
        status: 202,
      },
    );
  } catch (error) {
    return jsonError(toApiError(error), context);
  }
};
