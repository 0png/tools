type KvGetType = "json" | "text";

export type KvNamespaceLike = {
  get(key: string, type: "json"): Promise<unknown>;
  get(key: string, type?: "text"): Promise<string | null>;
  put(
    key: string,
    value: string,
    options?: {
      expirationTtl?: number;
    },
  ): Promise<void>;
};

type RuntimeLocals = {
  runtime?: {
    env?: {
      STATS_KV?: KvNamespaceLike;
    };
  };
};

export function getStatsKvFromLocals(locals: unknown): KvNamespaceLike | null {
  if (!isRuntimeLocals(locals)) {
    return null;
  }

  return locals.runtime?.env?.STATS_KV ?? null;
}

export async function readKvValue<T>(
  kv: KvNamespaceLike,
  key: string,
  type: KvGetType = "text",
): Promise<T | null> {
  const value = await kv.get(key, type as "json");
  return (value as T | null) ?? null;
}

function isRuntimeLocals(value: unknown): value is RuntimeLocals {
  if (!value || typeof value !== "object") {
    return false;
  }

  return "runtime" in value;
}
