import { describe, expect, it } from "vitest";
import {
  buildLocaleSwitchPath,
  buildPageMetadata,
  formatLocaleDate,
  formatLocaleNumber,
  localizePath,
  stripLocalePrefix,
} from "./site";

describe("i18n helpers", () => {
  it("localizes default and translated routes", () => {
    expect(localizePath("/tools/", "en")).toBe("/tools/");
    expect(localizePath("/tools/", "zh-TW")).toBe("/zh-tw/tools/");
    expect(localizePath("/zh-tw/tools/", "en")).toBe("/tools/");
  });

  it("strips locale prefixes safely", () => {
    expect(stripLocalePrefix("/zh-tw/")).toBe("/");
    expect(stripLocalePrefix("/zh-tw/tools/")).toBe("/tools/");
    expect(stripLocalePrefix("/tools/")).toBe("/tools/");
  });

  it("preserves query strings when switching locale", () => {
    expect(
      buildLocaleSwitchPath("/tools/", "zh-TW", "?category=developer&page=2"),
    ).toBe("/zh-tw/tools/?category=developer&page=2");
  });

  it("builds canonical and hreflang metadata", () => {
    const metadata = buildPageMetadata({
      description: "desc",
      locale: "zh-TW",
      pathname: "/zh-tw/tools/",
      search: "?page=2",
      title: "title",
    });

    expect(metadata.htmlLang).toBe("zh-Hant");
    expect(metadata.canonical).toBe(
      "https://tools.0png.dev/zh-tw/tools/?page=2",
    );
    expect(metadata.alternates).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          href: "https://tools.0png.dev/tools/?page=2",
          hrefLang: "en",
        }),
        expect.objectContaining({
          href: "https://tools.0png.dev/zh-tw/tools/?page=2",
          hrefLang: "zh-Hant",
        }),
      ]),
    );
  });

  it("formats locale-sensitive numbers and dates", () => {
    expect(formatLocaleNumber("en", 1216)).toBe("1,216");
    expect(formatLocaleDate("zh-TW", "2026-06-21T00:00:00.000Z")).toContain(
      "2026",
    );
  });
});
