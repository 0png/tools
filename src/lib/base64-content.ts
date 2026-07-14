import type { Locale } from "@/i18n/site";
import { MAX_BASE64_INPUT_CHARACTERS } from "@/lib/base64";

export type Base64Content = {
  actions: {
    clear: string;
    copy: string;
    decode: string;
    download: string;
    encode: string;
    swap: string;
  };
  errors: {
    emptyInput: string;
    inputTooLarge: string;
    invalidBase64: string;
    invalidUnicode: string;
    invalidUtf8: string;
  };
  faq: Array<{ answer: string; question: string }>;
  howItWorks: string[];
  input: {
    decodeLabel: string;
    decodePlaceholder: string;
    encodeLabel: string;
    encodePlaceholder: string;
    helper: string;
  };
  labels: {
    bytes: string;
    characters: string;
    decodeMode: string;
    encodeMode: string;
    input: string;
    local: string;
    mode: string;
    output: string;
    workspace: string;
  };
  limits: string[];
  messages: {
    cleared: string;
    copied: string;
    copyUnavailable: string;
    decoded: string;
    downloaded: string;
    encoded: string;
    idleBody: string;
    idleTitle: string;
    swapped: string;
  };
  output: {
    decodeLabel: string;
    emptyBody: string;
    emptyTitle: string;
    encodeLabel: string;
  };
};

const limit = MAX_BASE64_INPUT_CHARACTERS.toLocaleString("en-US");

const contentByLocale: Record<Locale, Base64Content> = {
  en: {
    actions: {
      clear: "Clear",
      copy: "Copy result",
      decode: "Decode Base64",
      download: "Download .txt",
      encode: "Encode text",
      swap: "Use as input",
    },
    errors: {
      emptyInput: "Enter text before running the tool.",
      inputTooLarge: `Input exceeds the ${limit} character guard.`,
      invalidBase64: "This is not valid standard Base64 text.",
      invalidUnicode:
        "The input contains an incomplete Unicode surrogate and cannot round-trip exactly.",
      invalidUtf8:
        "The Base64 is valid, but its bytes are not UTF-8 text. This tool decodes text rather than arbitrary binary files.",
    },
    faq: [
      {
        question: "Does this handle emoji and non-Latin text?",
        answer:
          "Yes. Plain text is converted through UTF-8 before Base64 encoding, so emoji, Traditional Chinese, accents, and mixed scripts round-trip correctly.",
      },
      {
        question: "Does any input leave this browser tab?",
        answer:
          "No. Encoding, decoding, validation, copy preparation, and downloads are created locally. The tool does not send your text to the Worker.",
      },
      {
        question: "Can it decode binary Base64?",
        answer:
          "This version is intentionally text-focused and requires decoded bytes to be valid UTF-8. A binary file decoder should expose file type and size controls separately.",
      },
    ],
    howItWorks: [
      "Choose Encode for plain UTF-8 text or Decode for standard Base64 text.",
      "Run the conversion locally. Decode accepts harmless whitespace and omitted trailing padding, while malformed input is rejected explicitly.",
      "Copy, download, or move the result back into the input to verify a round-trip without losing page context.",
    ],
    input: {
      decodeLabel: "Base64 input",
      decodePlaceholder: "SGVsbG8sIOS4lueVjCDwn5GL",
      encodeLabel: "Plain text input",
      encodePlaceholder: "Hello, 世界 👋",
      helper: `Local UTF-8 processing only · ${limit} character guard`,
    },
    labels: {
      bytes: "{count} bytes",
      characters: "{count} chars",
      decodeMode: "Decode",
      encodeMode: "Encode",
      input: "Input",
      local: "UTF-8 · local only · no upload",
      mode: "Conversion mode",
      output: "Output",
      workspace: "Base64 workbench",
    },
    limits: [
      `Input guard: ${limit} characters before conversion.`,
      "Decode accepts standard Base64 with optional whitespace or missing trailing padding; URL-safe Base64 is not silently rewritten.",
      "Decoded bytes must be valid UTF-8 text. Clipboard access may require browser permission, but the output always remains selectable.",
    ],
    messages: {
      cleared: "Workspace cleared locally.",
      copied: "Result copied to the clipboard.",
      copyUnavailable:
        "Clipboard access is unavailable here. The result remains selectable.",
      decoded: "Base64 decoded to UTF-8 text.",
      downloaded: "A local text download was prepared.",
      encoded: "UTF-8 text encoded as Base64.",
      idleBody: "Choose a mode and run a local conversion.",
      idleTitle: "Ready for input",
      swapped:
        "The previous result is now the input and the mode was reversed.",
    },
    output: {
      decodeLabel: "Decoded text",
      emptyBody:
        "Your result will stay in this stable pane for copy, download, or another pass.",
      emptyTitle: "No converted value yet",
      encodeLabel: "Base64 result",
    },
  },
  "zh-TW": {
    actions: {
      clear: "清除",
      copy: "複製結果",
      decode: "解碼 Base64",
      download: "下載 .txt",
      encode: "編碼文字",
      swap: "移回輸入",
    },
    errors: {
      emptyInput: "請先輸入文字再執行。",
      inputTooLarge: `輸入超過 ${limit} 字元保護上限。`,
      invalidBase64: "這不是有效的標準 Base64 文字。",
      invalidUnicode:
        "輸入包含不完整的 Unicode surrogate，無法正確 round-trip。",
      invalidUtf8:
        "Base64 格式有效，但解出的 bytes 不是 UTF-8 文字；這個工具處理文字，不把任意二進位資料偽裝成文字。",
    },
    faq: [
      {
        question: "Emoji 與非拉丁文字能正確處理嗎？",
        answer:
          "可以。原文會先以 UTF-8 轉成 bytes 再編碼，因此 emoji、繁體中文、重音字元與混合語系都能正確 round-trip。",
      },
      {
        question: "輸入內容會離開這個瀏覽器分頁嗎？",
        answer:
          "不會。編碼、解碼、驗證、複製前準備與下載檔都在本地產生，不會把文字送到 Worker。",
      },
      {
        question: "可以解碼二進位 Base64 嗎？",
        answer:
          "這一版專注在文字，解出的 bytes 必須是有效 UTF-8。二進位檔案解碼應另外提供檔案類型與大小控制。",
      },
    ],
    howItWorks: [
      "原文選擇 Encode；標準 Base64 文字選擇 Decode。",
      "轉換完全在本地執行。Decode 可接受無害空白與省略尾端 padding，但會明確拒絕格式錯誤。",
      "可複製、下載，或把結果移回輸入並反轉模式，直接檢查 round-trip。",
    ],
    input: {
      decodeLabel: "Base64 輸入",
      decodePlaceholder: "SGVsbG8sIOS4lueVjCDwn5GL",
      encodeLabel: "原文輸入",
      encodePlaceholder: "Hello, 世界 👋",
      helper: `只在本地處理 UTF-8 · ${limit} 字元保護上限`,
    },
    labels: {
      bytes: "{count} bytes",
      characters: "{count} 字元",
      decodeMode: "Decode",
      encodeMode: "Encode",
      input: "輸入",
      local: "UTF-8 · 只在本機 · 不上傳",
      mode: "轉換模式",
      output: "輸出",
      workspace: "Base64 工作台",
    },
    limits: [
      `輸入保護：轉換前最多 ${limit} 字元。`,
      "Decode 接受標準 Base64、可省略尾端 padding，也會忽略空白；不會偷偷改寫 URL-safe Base64。",
      "解碼結果必須是有效 UTF-8 文字。剪貼簿可能需要瀏覽器權限，但輸出永遠可手動選取。",
    ],
    messages: {
      cleared: "已在本地清空工作區。",
      copied: "結果已複製到剪貼簿。",
      copyUnavailable: "目前無法使用剪貼簿；結果仍可手動選取。",
      decoded: "Base64 已解碼為 UTF-8 文字。",
      downloaded: "已在本地準備文字下載檔。",
      encoded: "UTF-8 文字已編碼為 Base64。",
      idleBody: "選擇模式後執行一次本地轉換。",
      idleTitle: "等待輸入",
      swapped: "上一個結果已移回輸入，並反轉轉換模式。",
    },
    output: {
      decodeLabel: "解碼文字",
      emptyBody: "結果會固定留在此處，方便複製、下載或再次處理。",
      emptyTitle: "目前還沒有轉換結果",
      encodeLabel: "Base64 結果",
    },
  },
};

export function getBase64Content(locale: Locale): Base64Content {
  return contentByLocale[locale];
}
