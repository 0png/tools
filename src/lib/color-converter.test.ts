import { describe, expect, it } from "vitest";

import {
  colorFromHsl,
  colorFromRgb,
  colorToHsl,
  formatHexColor,
  formatHslColor,
  formatRgbColor,
  getReadableInk,
  parseHexColor,
} from "@/lib/color-converter";

describe("color converter", () => {
  it("parses short and long HEX values including alpha", () => {
    expect(parseHexColor("#f63")).toMatchObject({
      color: { alpha: 1, blue: 51, green: 102, red: 255 },
      ok: true,
    });

    const parsed = parseHexColor("33669980");
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.color).toMatchObject({ blue: 153, green: 102, red: 51 });
      expect(parsed.color.alpha).toBeCloseTo(128 / 255, 6);
    }
  });

  it("converts RGB primaries to stable HSL values", () => {
    expect(colorToHsl({ alpha: 1, blue: 0, green: 0, red: 255 })).toMatchObject(
      {
        hue: 0,
        lightness: 50,
        saturation: 100,
      },
    );
    expect(colorToHsl({ alpha: 1, blue: 0, green: 255, red: 0 })).toMatchObject(
      {
        hue: 120,
        lightness: 50,
        saturation: 100,
      },
    );
    expect(colorToHsl({ alpha: 1, blue: 255, green: 0, red: 0 })).toMatchObject(
      {
        hue: 240,
        lightness: 50,
        saturation: 100,
      },
    );
  });

  it("keeps HSL to RGB round-trip error within one channel value", () => {
    const samples = [
      { alpha: 1, blue: 53, green: 92, red: 255 },
      { alpha: 0.4, blue: 202, green: 139, red: 28 },
      { alpha: 1, blue: 127, green: 127, red: 127 },
    ];

    for (const sample of samples) {
      const hsl = colorToHsl(sample);
      const converted = colorFromHsl(
        hsl.hue,
        hsl.saturation,
        hsl.lightness,
        hsl.alpha,
      );
      expect(converted).not.toBeNull();
      if (converted) {
        expect(Math.abs(converted.red - sample.red)).toBeLessThanOrEqual(1);
        expect(Math.abs(converted.green - sample.green)).toBeLessThanOrEqual(1);
        expect(Math.abs(converted.blue - sample.blue)).toBeLessThanOrEqual(1);
      }
    }
  });

  it("formats CSS-ready HEX, RGB, and HSL with alpha", () => {
    const color = { alpha: 0.5, blue: 53, green: 92, red: 255 };
    expect(formatHexColor(color)).toBe("#FF5C3580");
    expect(formatRgbColor(color)).toBe("rgb(255 92 53 / 0.5)");
    expect(formatHslColor(color)).toMatch(/^hsl\(.+ \/ 0\.5\)$/);
  });

  it("chooses the higher-contrast preview ink", () => {
    expect(getReadableInk({ alpha: 1, blue: 53, green: 92, red: 255 })).toBe(
      "dark",
    );
    expect(getReadableInk({ alpha: 1, blue: 0, green: 0, red: 0 })).toBe(
      "light",
    );
    expect(getReadableInk({ alpha: 1, blue: 255, green: 255, red: 255 })).toBe(
      "dark",
    );
  });

  it("rejects invalid formats and channel ranges", () => {
    expect(parseHexColor("#12")).toEqual({ code: "invalid-hex", ok: false });
    expect(colorFromRgb(256, 0, 0)).toBeNull();
    expect(colorFromRgb(12.5, 0, 0)).toBeNull();
    expect(colorFromHsl(361, 50, 50)).toBeNull();
    expect(colorFromHsl(120, -1, 50)).toBeNull();
  });
});
