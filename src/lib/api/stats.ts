import type {
  AvailableCountMetric,
  CountAvailabilityReason,
  CountMetric,
  StatsResponse,
  TrackUseRequest,
  TrackUseResponse,
} from "@/lib/api/contracts";
import {
  getStatsKvFromLocals,
  readKvValue,
  type KvNamespaceLike,
} from "@/lib/api/runtime";
import { getToolMetadataById, listToolMetadata } from "@/lib/tools/metadata";

const REQUEST_COUNT_KEY = "request_count";
const TOTAL_USES_KEY = "total_uses";
const TRACK_USE_RATE_LIMIT_TTL_SECONDS = 120;

export function createUnavailableCount(
  reason: CountAvailabilityReason,
): CountMetric {
  return {
    reason,
    status: "unavailable",
  };
}

export function getStatsKv(locals: unknown): KvNamespaceLike | null {
  return getStatsKvFromLocals(locals);
}

export async function buildStatsResponse(
  kv: KvNamespaceLike | null,
): Promise<StatsResponse> {
  const tools = createAvailableCount(listToolMetadata().length);

  if (!kv) {
    return {
      toolRequests: createUnavailableCount("not-configured"),
      tools,
      totalUses: createUnavailableCount("not-configured"),
      updatedAt: null,
    };
  }

  try {
    const [totalUsesValue, requestCountValue] = await Promise.all([
      readCounter(kv, TOTAL_USES_KEY),
      readCounter(kv, REQUEST_COUNT_KEY),
    ]);

    return {
      toolRequests: createAvailableCount(requestCountValue),
      tools,
      totalUses: createAvailableCount(totalUsesValue),
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return {
      toolRequests: createUnavailableCount("kv-error"),
      tools,
      totalUses: createUnavailableCount("kv-error"),
      updatedAt: null,
    };
  }
}

export async function trackToolUse(
  kv: KvNamespaceLike | null,
  request: Request,
  payload: TrackUseRequest,
): Promise<TrackUseResponse> {
  const tool = getToolMetadataById(payload.toolId);

  if (!tool) {
    throw new Error("Unknown tool ID should be validated before tracking.");
  }

  if (!kv) {
    return {
      accepted: true,
      outcome: {
        reason: "not-configured",
        status: "unavailable",
        toolId: payload.toolId,
      },
    };
  }

  try {
    const rateLimitKey = await buildTrackUseRateLimitKey(
      request,
      payload.toolId,
    );

    if (rateLimitKey) {
      const existingMarker = await readKvValue<string>(kv, rateLimitKey);

      if (existingMarker) {
        return {
          accepted: true,
          outcome: {
            status: "ignored",
            toolId: payload.toolId,
          },
        };
      }

      await kv.put(rateLimitKey, "1", {
        expirationTtl: TRACK_USE_RATE_LIMIT_TTL_SECONDS,
      });
    }

    const [totalUses, toolUses] = await Promise.all([
      incrementCounter(kv, TOTAL_USES_KEY),
      incrementCounter(kv, getPerToolUsesKey(payload.toolId)),
    ]);

    return {
      accepted: true,
      outcome: {
        status: "tracked",
        toolId: payload.toolId,
        toolUses,
        totalUses,
        trackedAt: new Date().toISOString(),
      },
    };
  } catch {
    return {
      accepted: true,
      outcome: {
        reason: "kv-error",
        status: "unavailable",
        toolId: payload.toolId,
      },
    };
  }
}

export function isValidTrackUseRequestBody(
  value: unknown,
): value is TrackUseRequest {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (
    typeof candidate.toolId !== "string" ||
    !candidate.toolId.trim() ||
    !Number.isInteger(candidate.eventVersion) ||
    Number(candidate.eventVersion) < 1
  ) {
    return false;
  }

  if (
    candidate.clientTimestamp !== undefined &&
    typeof candidate.clientTimestamp !== "string" &&
    typeof candidate.clientTimestamp !== "number"
  ) {
    return false;
  }

  if (
    typeof candidate.clientTimestamp === "string" &&
    candidate.clientTimestamp.length > 64
  ) {
    return false;
  }

  return true;
}

function createAvailableCount(value: number): AvailableCountMetric {
  return {
    displayValue: formatCompactCount(value),
    status: "available",
    value,
  };
}

async function incrementCounter(
  kv: KvNamespaceLike,
  key: string,
): Promise<number> {
  const currentValue = await readCounter(kv, key);
  const nextValue = currentValue + 1;
  await kv.put(key, String(nextValue));
  return nextValue;
}

async function readCounter(kv: KvNamespaceLike, key: string): Promise<number> {
  const rawValue = await readKvValue<string>(kv, key);

  if (rawValue === null) {
    return 0;
  }

  const parsedValue = Number(rawValue);

  if (!Number.isFinite(parsedValue) || parsedValue < 0) {
    throw new Error(`Invalid counter value for ${key}`);
  }

  return Math.floor(parsedValue);
}

function formatCompactCount(value: number): string {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: value >= 1000 ? 1 : 0,
    notation: value >= 1000 ? "compact" : "standard",
  }).format(value);
}

function getPerToolUsesKey(toolId: string): string {
  return `tool_uses:${toolId}`;
}

async function buildTrackUseRateLimitKey(
  request: Request,
  toolId: string,
): Promise<string | null> {
  const clientIp =
    request.headers.get("cf-connecting-ip") ??
    request.headers
      .get("x-forwarded-for")
      ?.split(",")
      .map((entry) => entry.trim())
      .find(Boolean) ??
    null;

  if (!clientIp) {
    return null;
  }

  const bucket = Math.floor(Date.now() / 60_000);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(clientIp),
  );
  const hash = Array.from(new Uint8Array(digest).slice(0, 8))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");

  return `rate_limit:track_use:${toolId}:${bucket}:${hash}`;
}
