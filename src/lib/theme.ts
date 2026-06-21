import type { Locale } from "@/i18n/site";

export const themeStorageKey = "tools-theme";
export const themeOptions = ["system", "light", "dark"] as const;

export type ThemeOption = (typeof themeOptions)[number];

export const themeLabels: Record<
  Locale,
  Record<ThemeOption | "legend", string>
> = {
  en: {
    legend: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
  },
  "zh-TW": {
    legend: "主題",
    system: "系統",
    light: "亮色",
    dark: "暗色",
  },
};
