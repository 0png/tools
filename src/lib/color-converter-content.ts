import type { Locale } from "@/i18n/site";

export type ColorConverterContent = {
  actions: {
    copy: string;
    reset: string;
  };
  errors: {
    alpha: string;
    clipboard: string;
    hex: string;
    hsl: string;
    rgb: string;
  };
  faq: Array<{ answer: string; question: string }>;
  formats: {
    alpha: string;
    blue: string;
    green: string;
    hex: string;
    hsl: string;
    hue: string;
    lightness: string;
    red: string;
    rgb: string;
    saturation: string;
  };
  howItWorks: string[];
  labels: {
    editableFormats: string;
    keyboardAlternative: string;
    local: string;
    nativePicker: string;
    preview: string;
    previewInk: string;
    workspace: string;
  };
  limits: string[];
  messages: {
    copied: string;
    idle: string;
    reset: string;
    updatedFrom: string;
  };
};

const contentByLocale: Record<Locale, ColorConverterContent> = {
  en: {
    actions: {
      copy: "Copy",
      reset: "Reset accent",
    },
    errors: {
      alpha: "Alpha must be from 0 to 100%.",
      clipboard: "Clipboard access is unavailable. Select the value manually.",
      hex: "Use 3, 4, 6, or 8 hexadecimal digits, such as #FF5C35CC.",
      hsl: "Hue must be 0–360; saturation and lightness must be 0–100.",
      rgb: "Red, green, and blue must each be from 0 to 255.",
    },
    faq: [
      {
        question: "Can I convert in every direction?",
        answer:
          "Yes. Editing HEX updates RGB and HSL; editing RGB or HSL updates the other formats and preview. Alpha is shared across all three representations.",
      },
      {
        question: "Do I have to use the visual color picker?",
        answer:
          "No. Every channel has a labeled keyboard-accessible text or number field. The native picker is only a convenient extra input.",
      },
      {
        question: "How precise is the conversion?",
        answer:
          "RGB channels are stored as integers from 0–255. HSL display values are rounded to two decimals, and a displayed HSL round-trip stays within one RGB channel step.",
      },
    ],
    formats: {
      alpha: "Alpha",
      blue: "Blue",
      green: "Green",
      hex: "HEX",
      hsl: "HSL",
      hue: "Hue",
      lightness: "Lightness",
      red: "Red",
      rgb: "RGB",
      saturation: "Saturation",
    },
    howItWorks: [
      "Edit HEX, RGB, or HSL using the labeled fields. The most recently valid format becomes the source of truth.",
      "All other values, the alpha-aware preview, and readable preview ink update immediately in this browser tab.",
      "Copy CSS-ready values in any format; invalid input keeps the last valid preview visible and explains the exact allowed range.",
    ],
    labels: {
      editableFormats: "Editable formats",
      keyboardAlternative:
        "All numeric fields are a keyboard alternative to the visual picker.",
      local: "Live conversion · local only · no upload",
      nativePicker: "Visual color picker",
      preview: "Live color preview",
      previewInk: "Auto preview ink",
      workspace: "Color calibration desk",
    },
    limits: [
      "HEX accepts #RGB, #RGBA, #RRGGBB, and #RRGGBBAA.",
      "RGB uses integer channels from 0–255. HSL uses hue 0–360 and percentage saturation/lightness from 0–100.",
      "The native picker cannot edit alpha, so alpha always remains available as a separate range and number input.",
    ],
    messages: {
      copied: "{format} copied to the clipboard.",
      idle: "Edit any valid format to recalibrate every value.",
      reset: "Restored the 0png accent color.",
      updatedFrom: "Updated from {format}.",
    },
  },
  "zh-TW": {
    actions: {
      copy: "複製",
      reset: "重設識別色",
    },
    errors: {
      alpha: "Alpha 必須介於 0 到 100%。",
      clipboard: "目前無法使用剪貼簿，請手動選取數值。",
      hex: "請輸入 3、4、6 或 8 位十六進位，例如 #FF5C35CC。",
      hsl: "Hue 必須是 0–360；飽和度與亮度必須是 0–100。",
      rgb: "Red、Green、Blue 都必須介於 0 到 255。",
    },
    faq: [
      {
        question: "三種格式都能互相轉換嗎？",
        answer:
          "可以。編輯 HEX 會更新 RGB 與 HSL；編輯 RGB 或 HSL 也會同步其他格式與預覽。Alpha 由三種格式共用。",
      },
      {
        question: "一定要用視覺 color picker 嗎？",
        answer:
          "不用。每個 channel 都有具標籤、可鍵盤操作的文字或數字欄位；原生 picker 只是額外的快速入口。",
      },
      {
        question: "轉換精度如何？",
        answer:
          "RGB channel 以 0–255 整數保存；HSL 顯示到小數點後兩位，使用顯示值 round-trip 時誤差維持在一個 RGB channel step 內。",
      },
    ],
    formats: {
      alpha: "Alpha",
      blue: "Blue",
      green: "Green",
      hex: "HEX",
      hsl: "HSL",
      hue: "Hue",
      lightness: "Lightness",
      red: "Red",
      rgb: "RGB",
      saturation: "Saturation",
    },
    howItWorks: [
      "直接編輯有標籤的 HEX、RGB 或 HSL 欄位；最後一組有效輸入會成為新的色彩來源。",
      "其他格式、包含 alpha 的預覽與自動可讀預覽文字會在這個分頁內立即同步。",
      "可複製任一 CSS-ready 格式；無效輸入會保留上一個有效預覽，並說明允許範圍。",
    ],
    labels: {
      editableFormats: "可編輯格式",
      keyboardAlternative: "所有數字欄位都是視覺 picker 的鍵盤替代操作。",
      local: "即時互轉 · 只在本機 · 不上傳",
      nativePicker: "視覺 color picker",
      preview: "即時色彩預覽",
      previewInk: "自動預覽文字",
      workspace: "色彩校準台",
    },
    limits: [
      "HEX 支援 #RGB、#RGBA、#RRGGBB 與 #RRGGBBAA。",
      "RGB 使用 0–255 整數 channel；HSL 使用 0–360 hue 與 0–100 的飽和度／亮度百分比。",
      "原生 picker 無法編輯 alpha，因此 alpha 始終另有 range 與數字輸入。",
    ],
    messages: {
      copied: "已複製 {format} 到剪貼簿。",
      idle: "編輯任一有效格式，即時重新校準所有數值。",
      reset: "已恢復 0png 橘紅識別色。",
      updatedFrom: "已從 {format} 更新。",
    },
  },
};

export function getColorConverterContent(
  locale: Locale,
): ColorConverterContent {
  return contentByLocale[locale];
}
