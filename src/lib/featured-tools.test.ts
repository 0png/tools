import { describe, expect, it } from "vitest";

import {
  FEATURED_BENTO_LAYOUT,
  getFeaturedColumnSpan,
} from "@/lib/featured-tools";

describe("featured tool layout", () => {
  it("keeps the homepage bento order stable", () => {
    expect(FEATURED_BENTO_LAYOUT.map((item) => item.columnSpan)).toEqual([
      8, 4, 4, 4, 4, 4,
    ]);
  });

  it("falls back to compact cards after the defined pattern", () => {
    expect(getFeaturedColumnSpan(0)).toBe(8);
    expect(getFeaturedColumnSpan(1)).toBe(4);
    expect(getFeaturedColumnSpan(8)).toBe(4);
  });
});
