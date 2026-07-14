import { describe, expect, it } from "vitest";

import {
  buildCommandSearchHref,
  getNextCommandSearchIndex,
  shouldRunCommandSearch,
} from "@/lib/command-search";

describe("command search helpers", () => {
  it("preserves the directory path when building query hrefs", () => {
    expect(buildCommandSearchHref("/tools/", "json formatter")).toBe(
      "/tools/?q=json+formatter",
    );
    expect(
      buildCommandSearchHref("/zh-tw/tools/?category=developer", "json"),
    ).toBe("/zh-tw/tools/?category=developer&q=json");
  });

  it("wraps keyboard navigation across results", () => {
    expect(getNextCommandSearchIndex(-1, 4, "next")).toBe(0);
    expect(getNextCommandSearchIndex(3, 4, "next")).toBe(0);
    expect(getNextCommandSearchIndex(0, 4, "previous")).toBe(3);
    expect(getNextCommandSearchIndex(-1, 4, "previous")).toBe(3);
  });

  it("requires at least two visible characters before searching", () => {
    expect(shouldRunCommandSearch("j")).toBe(false);
    expect(shouldRunCommandSearch("  json ")).toBe(true);
  });
});
