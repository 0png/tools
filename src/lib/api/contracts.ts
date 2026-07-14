import type {
  ToolDirectoryResponse,
  ToolSearchResponse,
} from "@/lib/tools/catalog";

export type CountAvailabilityReason = "kv-error" | "not-configured";

export type AvailableCountMetric = {
  displayValue: string;
  status: "available";
  value: number;
};

export type UnavailableCountMetric = {
  reason: CountAvailabilityReason;
  status: "unavailable";
};

export type CountMetric = AvailableCountMetric | UnavailableCountMetric;

export type StatsResponse = {
  toolRequests: CountMetric;
  tools: AvailableCountMetric;
  totalUses: CountMetric;
  updatedAt: string | null;
};

export type TrackUseRequest = {
  clientTimestamp?: number | string;
  eventVersion: number;
  toolId: string;
};

export type TrackUseOutcome =
  | {
      status: "ignored";
      toolId: string;
    }
  | {
      status: "tracked";
      toolId: string;
      totalUses: number;
      toolUses: number;
      trackedAt: string;
    }
  | {
      reason: CountAvailabilityReason;
      status: "unavailable";
      toolId: string;
    };

export type TrackUseResponse = {
  accepted: boolean;
  outcome: TrackUseOutcome;
};

export type ToolListQuery = {
  category?: string;
  featured?: boolean;
  limit?: number;
  locale?: "en" | "zh-Hant";
  page?: number;
  q?: string;
  sort?: "name" | "sortOrder" | "updatedAt";
  status?: "available" | "beta";
};

export type ToolSearchQuery = {
  category?: string;
  limit?: number;
  locale?: "en" | "zh-Hant";
  q: string;
};

export type ApiResponseMap = {
  search: ToolSearchResponse;
  stats: StatsResponse;
  tools: ToolDirectoryResponse;
  trackUse: TrackUseResponse;
};
