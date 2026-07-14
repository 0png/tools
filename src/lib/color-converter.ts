export type RgbaColor = {
  alpha: number;
  blue: number;
  green: number;
  red: number;
};

export type HslaColor = {
  alpha: number;
  hue: number;
  lightness: number;
  saturation: number;
};

export type HexParseResult =
  | { color: RgbaColor; ok: true }
  | { code: "invalid-hex"; ok: false };

const HEX_PATTERN = /^#?([\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i;

export function parseHexColor(input: string): HexParseResult {
  const match = input.trim().match(HEX_PATTERN);

  if (!match) {
    return { code: "invalid-hex", ok: false };
  }

  const source = match[1];
  const expanded =
    source.length === 3 || source.length === 4
      ? Array.from(source, (character) => `${character}${character}`).join("")
      : source;
  const hasAlpha = expanded.length === 8;

  return {
    color: {
      alpha: hasAlpha ? Number.parseInt(expanded.slice(6, 8), 16) / 255 : 1,
      blue: Number.parseInt(expanded.slice(4, 6), 16),
      green: Number.parseInt(expanded.slice(2, 4), 16),
      red: Number.parseInt(expanded.slice(0, 2), 16),
    },
    ok: true,
  };
}

export function colorFromRgb(
  red: number,
  green: number,
  blue: number,
  alpha = 1,
): RgbaColor | null {
  if (
    !Number.isInteger(red) ||
    !Number.isInteger(green) ||
    !Number.isInteger(blue) ||
    !isInRange(red, 0, 255) ||
    !isInRange(green, 0, 255) ||
    !isInRange(blue, 0, 255) ||
    !isInRange(alpha, 0, 1)
  ) {
    return null;
  }

  return {
    alpha,
    blue,
    green,
    red,
  };
}

export function colorFromHsl(
  hue: number,
  saturation: number,
  lightness: number,
  alpha = 1,
): RgbaColor | null {
  if (
    !isInRange(hue, 0, 360) ||
    !isInRange(saturation, 0, 100) ||
    !isInRange(lightness, 0, 100) ||
    !isInRange(alpha, 0, 1)
  ) {
    return null;
  }

  const normalizedHue = (hue % 360) / 360;
  const normalizedSaturation = saturation / 100;
  const normalizedLightness = lightness / 100;

  if (normalizedSaturation === 0) {
    const channel = Math.round(normalizedLightness * 255);
    return { alpha, blue: channel, green: channel, red: channel };
  }

  const q =
    normalizedLightness < 0.5
      ? normalizedLightness * (1 + normalizedSaturation)
      : normalizedLightness +
        normalizedSaturation -
        normalizedLightness * normalizedSaturation;
  const p = 2 * normalizedLightness - q;

  return {
    alpha,
    blue: Math.round(hueToRgb(p, q, normalizedHue - 1 / 3) * 255),
    green: Math.round(hueToRgb(p, q, normalizedHue) * 255),
    red: Math.round(hueToRgb(p, q, normalizedHue + 1 / 3) * 255),
  };
}

export function colorToHsl(color: RgbaColor): HslaColor {
  const red = color.red / 255;
  const green = color.green / 255;
  const blue = color.blue / 255;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const delta = maximum - minimum;
  const lightness = (maximum + minimum) / 2;
  let hue = 0;
  let saturation = 0;

  if (delta !== 0) {
    saturation =
      lightness > 0.5
        ? delta / (2 - maximum - minimum)
        : delta / (maximum + minimum);

    if (maximum === red) {
      hue = (green - blue) / delta + (green < blue ? 6 : 0);
    } else if (maximum === green) {
      hue = (blue - red) / delta + 2;
    } else {
      hue = (red - green) / delta + 4;
    }

    hue *= 60;
  }

  return {
    alpha: color.alpha,
    hue: round(hue, 2),
    lightness: round(lightness * 100, 2),
    saturation: round(saturation * 100, 2),
  };
}

export function formatHexColor(
  color: RgbaColor,
  alphaMode: "always" | "auto" = "auto",
): string {
  const channels = [color.red, color.green, color.blue].map((channel) =>
    Math.round(channel).toString(16).padStart(2, "0").toUpperCase(),
  );
  const includeAlpha = alphaMode === "always" || color.alpha < 0.9995;

  if (includeAlpha) {
    channels.push(
      Math.round(color.alpha * 255)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase(),
    );
  }

  return `#${channels.join("")}`;
}

export function formatRgbColor(color: RgbaColor): string {
  const channels = `${Math.round(color.red)} ${Math.round(color.green)} ${Math.round(color.blue)}`;
  return color.alpha < 0.9995
    ? `rgb(${channels} / ${formatDecimal(color.alpha)})`
    : `rgb(${channels})`;
}

export function formatHslColor(color: RgbaColor): string {
  const hsl = colorToHsl(color);
  const channels = `${formatDecimal(hsl.hue)} ${formatDecimal(hsl.saturation)}% ${formatDecimal(hsl.lightness)}%`;
  return color.alpha < 0.9995
    ? `hsl(${channels} / ${formatDecimal(color.alpha)})`
    : `hsl(${channels})`;
}

export function getReadableInk(color: RgbaColor): "dark" | "light" {
  const backgroundLuminance = getRelativeLuminance(
    color.red,
    color.green,
    color.blue,
  );
  const darkInkLuminance = getRelativeLuminance(23, 23, 20);
  const lightInkLuminance = getRelativeLuminance(248, 247, 242);

  return getContrastRatio(backgroundLuminance, darkInkLuminance) >=
    getContrastRatio(backgroundLuminance, lightInkLuminance)
    ? "dark"
    : "light";
}

function hueToRgb(p: number, q: number, sourceHue: number): number {
  let hue = sourceHue;
  if (hue < 0) hue += 1;
  if (hue > 1) hue -= 1;
  if (hue < 1 / 6) return p + (q - p) * 6 * hue;
  if (hue < 1 / 2) return q;
  if (hue < 2 / 3) return p + (q - p) * (2 / 3 - hue) * 6;
  return p;
}

function isInRange(value: number, minimum: number, maximum: number): boolean {
  return Number.isFinite(value) && value >= minimum && value <= maximum;
}

function round(value: number, places: number): number {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function formatDecimal(value: number): string {
  return String(round(value, 3));
}

function getRelativeLuminance(
  red: number,
  green: number,
  blue: number,
): number {
  return (
    0.2126 * linearize(red / 255) +
    0.7152 * linearize(green / 255) +
    0.0722 * linearize(blue / 255)
  );
}

function getContrastRatio(first: number, second: number): number {
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function linearize(value: number): number {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}
