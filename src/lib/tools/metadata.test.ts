import { describe, expect, it } from "vitest";

import {
  defineToolCatalog,
  getLatestToolMetadataUpdate,
  getToolMetadataById,
  listToolMetadata,
} from "@/lib/tools/metadata";

describe("tool metadata catalog", () => {
  it("exposes only public tools by default", () => {
    const tools = listToolMetadata();

    expect(tools.every((tool) => tool.status !== "planned")).toBe(true);
    expect(tools.map((tool) => tool.id)).toEqual([
      "json-formatter",
      "base64-encode-decode",
      "color-converter",
    ]);
  });

  it("can find a tool by stable id", () => {
    expect(getToolMetadataById("json-formatter")?.slug).toBe("json-formatter");
    expect(getToolMetadataById("missing-tool")).toBeUndefined();
  });

  it("returns the latest metadata update timestamp", () => {
    expect(getLatestToolMetadataUpdate()).toBe("2026-07-14T00:00:00.000Z");
  });

  it("rejects duplicate ids, duplicate slugs, and missing locales", () => {
    expect(() =>
      defineToolCatalog([
        {
          category: "developer",
          description: {
            en: "Alpha",
            "zh-Hant": "",
          },
          featured: false,
          id: "dup-tool",
          name: {
            en: "Alpha",
            "zh-Hant": "Alpha",
          },
          noUpload: true,
          processing: "local",
          slug: "dup-tool",
          sortOrder: 1,
          status: "available",
          tags: ["alpha"],
          updatedAt: "2026-06-21",
        },
        {
          category: "developer",
          description: {
            en: "Beta",
            "zh-Hant": "Beta",
          },
          featured: false,
          id: "dup-tool",
          name: {
            en: "Beta",
            "zh-Hant": "Beta",
          },
          noUpload: true,
          processing: "local",
          slug: "dup-tool",
          sortOrder: 2,
          status: "disabled",
          tags: ["beta"],
          updatedAt: "2026-06-21",
        },
      ]),
    ).toThrowError(/duplicate "dup-tool"|description\.zh-Hant is required/);
  });
});
