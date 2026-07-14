import type { Locale } from "@/i18n/site";
import { MAX_JSON_INPUT_CHARACTERS } from "@/lib/json-formatter";

type JsonFormatterFaqEntry = {
  answer: string;
  question: string;
};

type JsonFormatterContent = {
  actions: {
    clear: string;
    copy: string;
    format: string;
    minify: string;
    validate: string;
  };
  errors: {
    emptyInput: string;
    invalidJson: string;
    largeInput: string;
    lineColumn: string;
  };
  faq: JsonFormatterFaqEntry[];
  howItWorks: string[];
  input: {
    helper: string;
    label: string;
    placeholder: string;
  };
  limits: string[];
  messages: {
    clearedBody: string;
    clearedTitle: string;
    copiedBody: string;
    copiedTitle: string;
    copyUnavailable: string;
    formattedBody: string;
    formattedTitle: string;
    idleBody: string;
    idleTitle: string;
    minifiedBody: string;
    minifiedTitle: string;
    validBody: string;
    validTitle: string;
  };
  result: {
    emptyBody: string;
    emptyTitle: string;
    label: string;
  };
  summary: {
    characters: string;
    items: string;
    lines: string;
    rootTypeLabel: string;
    rootTypes: Record<
      "array" | "boolean" | "null" | "number" | "object" | "string",
      string
    >;
  };
};

const limitLabel = MAX_JSON_INPUT_CHARACTERS.toLocaleString("en-US");

const contentByLocale: Record<Locale, JsonFormatterContent> = {
  en: {
    actions: {
      clear: "Clear",
      copy: "Copy result",
      format: "Format",
      minify: "Minify",
      validate: "Validate",
    },
    errors: {
      emptyInput: "Paste JSON before running the formatter.",
      invalidJson: "Invalid JSON.",
      largeInput: `Input is larger than the ${limitLabel} character guard.`,
      lineColumn: "Line {line}, column {column}",
    },
    faq: [
      {
        question: "Does any JSON content leave the browser?",
        answer:
          "No. Parsing, formatting, minifying, validation, and copy preparation all stay in the browser. This tool does not send input or output content to the Worker.",
      },
      {
        question: "Why is there a large input guard?",
        answer:
          "The guard keeps the page responsive and prevents a local formatter action from locking up the main thread with unusually large pasted payloads.",
      },
      {
        question: "Can I locate parse errors quickly?",
        answer:
          "Yes. When the browser exposes a parse position, the tool surfaces line and column details plus the affected line excerpt.",
      },
    ],
    howItWorks: [
      "Paste JSON into the left workspace.",
      "Choose Format, Minify, or Validate. All three actions run locally in the browser.",
      "Read validation status and copy the stable result from the output panel without losing the original input.",
    ],
    input: {
      helper: `Local processing only. The guard currently stops pastes above roughly ${limitLabel} characters.`,
      label: "JSON input",
      placeholder:
        '{\n  "tool": "json-formatter",\n  "privacy": "local-only"\n}',
    },
    limits: [
      `Large input guard: ${limitLabel} characters.`,
      "This tool expects valid JSON syntax, not JavaScript object literals or trailing comments.",
      "Copy uses the browser clipboard API. If clipboard access is blocked, the result remains selectable in the output panel.",
    ],
    messages: {
      clearedBody: "Input, output, and status were reset locally.",
      clearedTitle: "Workspace cleared",
      copiedBody: "The current output is now in your clipboard.",
      copiedTitle: "Result copied",
      copyUnavailable:
        "Clipboard access is unavailable in this browser context. You can still select the result manually.",
      formattedBody: "JSON was reformatted with two-space indentation.",
      formattedTitle: "Formatting complete",
      idleBody:
        "Paste JSON, run a local action, and the output will stay here for copy or review.",
      idleTitle: "No result yet",
      minifiedBody: "Whitespace was removed without changing the parsed value.",
      minifiedTitle: "Minify complete",
      validBody:
        "The JSON parsed successfully. Validate keeps the original text unchanged in the result panel.",
      validTitle: "JSON is valid",
    },
    result: {
      emptyBody:
        "The result panel stays stable so success, copy, and validation states do not push the workspace around.",
      emptyTitle: "Run a local action to populate the result.",
      label: "Formatter result",
    },
    summary: {
      characters: "{count} chars",
      items: "{count} root items",
      lines: "{count} lines",
      rootTypeLabel: "Root type",
      rootTypes: {
        array: "Array",
        boolean: "Boolean",
        null: "Null",
        number: "Number",
        object: "Object",
        string: "String",
      },
    },
  },
  "zh-TW": {
    actions: {
      clear: "清除",
      copy: "複製結果",
      format: "格式化",
      minify: "壓縮",
      validate: "驗證",
    },
    errors: {
      emptyInput: "先貼上 JSON 再執行 formatter。",
      invalidJson: "JSON 格式無效。",
      largeInput: `輸入超過 ${limitLabel} 字元保護上限。`,
      lineColumn: "第 {line} 行，第 {column} 列",
    },
    faq: [
      {
        question: "JSON 內容會送出瀏覽器嗎？",
        answer:
          "不會。解析、格式化、壓縮、驗證與複製前的結果準備都只在瀏覽器內完成，不會把輸入或輸出內容送到 Worker。",
      },
      {
        question: "為什麼要設 large input guard？",
        answer:
          "這個保護是為了讓頁面保持可回應，避免超大的貼上內容讓本地 formatter 把主執行緒卡住。",
      },
      {
        question: "解析錯誤能快速定位嗎？",
        answer:
          "可以。只要瀏覽器有提供 parse position，工具就會顯示行列位置，並帶出對應那一行的片段。",
      },
    ],
    howItWorks: [
      "把 JSON 貼進左側工作區。",
      "選擇格式化、壓縮或驗證，三種操作都只在瀏覽器本地執行。",
      "直接在結果區讀取狀態並複製輸出，不需要犧牲原始輸入內容。",
    ],
    input: {
      helper: `完全本地處理。目前超過約 ${limitLabel} 字元的貼上內容會先被保護擋下。`,
      label: "JSON 輸入",
      placeholder:
        '{\n  "tool": "json-formatter",\n  "privacy": "local-only"\n}',
    },
    limits: [
      `大型輸入保護：${limitLabel} 字元。`,
      "這個工具預期接收的是有效 JSON 語法，不支援 JavaScript 物件字面值或 trailing comments。",
      "複製功能使用瀏覽器 clipboard API；若權限被阻擋，結果仍可在輸出區手動選取。",
    ],
    messages: {
      clearedBody: "輸入、輸出與狀態都已在本地清空。",
      clearedTitle: "已清除工作區",
      copiedBody: "目前輸出已放進剪貼簿。",
      copiedTitle: "已複製結果",
      copyUnavailable:
        "目前瀏覽器情境無法使用剪貼簿 API，但你仍可手動選取結果。",
      formattedBody: "JSON 已用兩個空白縮排重新格式化。",
      formattedTitle: "格式化完成",
      idleBody: "貼上 JSON 後執行本地操作，輸出會留在這裡供你檢查或複製。",
      idleTitle: "目前還沒有結果",
      minifiedBody: "已移除多餘空白，但不改變解析後的值。",
      minifiedTitle: "壓縮完成",
      validBody: "JSON 解析成功。驗證動作會把原始文字原封不動保留在結果區。",
      validTitle: "JSON 有效",
    },
    result: {
      emptyBody:
        "結果區會固定留在原位，不會因成功、複製或驗證狀態把工作區往下推。",
      emptyTitle: "執行一次本地操作後，結果會顯示在這裡。",
      label: "Formatter 結果",
    },
    summary: {
      characters: "{count} 字元",
      items: "根層級 {count} 個項目",
      lines: "{count} 行",
      rootTypeLabel: "根層級型別",
      rootTypes: {
        array: "陣列",
        boolean: "布林值",
        null: "Null",
        number: "數字",
        object: "物件",
        string: "字串",
      },
    },
  },
};

export function getJsonFormatterContent(locale: Locale): JsonFormatterContent {
  return contentByLocale[locale];
}
