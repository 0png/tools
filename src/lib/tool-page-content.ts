import type { Locale } from "@/i18n/site";
import type { ToolMetadata } from "@/lib/tools/metadata";

type ToolPageFaqEntry = {
  answer: string;
  question: string;
};

type ToolPageShellContent = {
  faq: ToolPageFaqEntry[];
  howItWorks: string[];
  limits: string[];
  resultBody: string;
  resultTitle: string;
  workspaceBody: string;
  workspaceTitle: string;
};

const shellContentByToolId: Record<
  string,
  Record<Locale, ToolPageShellContent>
> = {
  "json-formatter": {
    en: {
      faq: [
        {
          question: "Does JSON content leave the browser?",
          answer:
            "No. The formatter, validator, and minifier will run locally once the tool logic lands in T4.2.",
        },
        {
          question: "What will be tracked?",
          answer:
            "Only an anonymous completion event may be sent after a successful run. Input and output content are not included.",
        },
      ],
      howItWorks: [
        "Paste JSON into the workspace or drop sample text in later phases.",
        "The browser formatter will validate structure and point to the error location when parsing fails.",
        "Formatted or minified output will stay in the result panel for copy and reuse.",
      ],
      limits: [
        "The shell is live now, but the actual formatter actions arrive in T4.2.",
        "Very large payload handling will be guarded before formatting runs.",
        "Tracking or stats failures must never block the formatter output.",
      ],
      resultBody:
        "This result zone is intentionally already present so future output, copy actions, and validation messages do not push the workspace around.",
      resultTitle: "Result panel",
      workspaceBody:
        "The shared shell keeps the workspace in the first screen. In T4.2 this becomes the real JSON input, actions, and validation surface.",
      workspaceTitle: "JSON workspace",
    },
    "zh-TW": {
      faq: [
        {
          question: "JSON 內容會離開瀏覽器嗎？",
          answer:
            "不會。等 T4.2 接上真正功能後，格式化、驗證與壓縮都會在本地完成。",
        },
        {
          question: "之後會追蹤什麼？",
          answer: "只可能在成功完成後送出匿名完成事件，不包含輸入或輸出內容。",
        },
      ],
      howItWorks: [
        "後續可在工作區貼上 JSON 文字。",
        "瀏覽器內的 formatter 會先驗證結構，解析失敗時指出錯誤位置。",
        "格式化或壓縮後的結果會留在結果區，供你複製或繼續使用。",
      ],
      limits: [
        "目前先完成共用頁面骨架，真正 formatter 操作會在 T4.2 接上。",
        "大型內容會在執行格式化前先做輸入保護。",
        "追蹤或統計失敗不得影響工具本身輸出。",
      ],
      resultBody:
        "這個結果區先保留好位置，之後接上真實輸出、複製操作與驗證訊息時，不會把工作區推走。",
      resultTitle: "結果區",
      workspaceBody:
        "共用 shell 先把工作區固定在首屏內。到了 T4.2，這裡會替換成真正的 JSON 輸入、操作列與驗證介面。",
      workspaceTitle: "JSON 工作區",
    },
  },
  "base64-encode-decode": {
    en: {
      faq: [
        {
          question: "Does this support Unicode text?",
          answer:
            "Yes. Text is converted through UTF-8 so emoji, Traditional Chinese, accents, and mixed scripts round-trip correctly.",
        },
        {
          question: "Can I swap encoded and decoded values?",
          answer:
            "Yes. Use the result as the next input to reverse the mode and verify a round-trip without leaving the workspace.",
        },
      ],
      howItWorks: [
        "Enter plain text or Base64 text in the workspace.",
        "Choose encode or decode without leaving the page or sending content to the server.",
        "Keep the result visible for copy, download, or another pass.",
      ],
      limits: [
        "Input is guarded at 1,000,000 characters before conversion.",
        "Invalid Base64 input will surface as a local validation error, not a silent failure.",
        "The tool must preserve content locally and avoid network dependency for core flow.",
      ],
      resultBody:
        "Encoded or decoded text stays here for copy, download, or another local pass.",
      resultTitle: "Encoded / decoded output",
      workspaceBody:
        "Encode or decode UTF-8 text locally, then move the result back into the input when you want to verify a round-trip.",
      workspaceTitle: "Base64 workspace",
    },
    "zh-TW": {
      faq: [
        {
          question: "支援 Unicode 文字嗎？",
          answer:
            "支援。文字會先透過 UTF-8 轉換，因此 emoji、繁體中文、重音字元與混合語系都能正確 round-trip。",
        },
        {
          question: "可以交換編碼前後內容嗎？",
          answer:
            "可以。把結果移回輸入會同時反轉模式，能直接在工作區檢查 round-trip。",
        },
      ],
      howItWorks: [
        "在工作區輸入原文或 Base64 文字。",
        "直接選擇 encode 或 decode，不必離頁，也不會把內容送到伺服器。",
        "結果會保留在結果區，方便複製、下載或再處理一次。",
      ],
      limits: [
        "轉換前會以 1,000,000 字元作為輸入保護上限。",
        "無效的 Base64 輸入會以本地驗證錯誤呈現，不會靜默失敗。",
        "核心流程必須保持本地處理，不能依賴網路才能使用。",
      ],
      resultBody:
        "編碼或解碼結果會留在這裡，方便複製、下載或再做一次本地處理。",
      resultTitle: "編碼 / 解碼結果",
      workspaceBody:
        "在本地編碼或解碼 UTF-8 文字，也能把結果移回輸入直接檢查 round-trip。",
      workspaceTitle: "Base64 工作區",
    },
  },
  "color-converter": {
    en: {
      faq: [
        {
          question: "Does this support HEX, RGB, and HSL?",
          answer:
            "Yes. Editing any valid format updates the other formats, shared alpha value, and live preview immediately.",
        },
        {
          question: "Is a browser color input required?",
          answer:
            "No. Keyboard-friendly numeric fields remain available alongside the optional visual picker.",
        },
      ],
      howItWorks: [
        "Enter any supported color format in the workspace.",
        "The browser converts values across HEX, RGB, and HSL locally.",
        "Preview, copy actions, and alternate formats remain visible in the result area.",
      ],
      limits: [
        "HEX supports 3, 4, 6, or 8 digits; RGB, HSL, and alpha use explicit numeric ranges.",
        "Keyboard-friendly input remains mandatory even if a native color control is added.",
        "Result preview must stay usable in both light and dark themes.",
      ],
      resultBody:
        "The alpha-aware preview, converted values, and copy actions stay visible together.",
      resultTitle: "Converted values",
      workspaceBody:
        "Edit HEX, RGB, or HSL values and the local calibration desk keeps every representation in sync.",
      workspaceTitle: "Color workspace",
    },
    "zh-TW": {
      faq: [
        {
          question: "支援 HEX、RGB、HSL 嗎？",
          answer:
            "支援。編輯任一有效格式時，其他格式、共用 alpha 與即時預覽都會立刻同步。",
        },
        {
          question: "一定要靠瀏覽器 color input 嗎？",
          answer: "不用。可鍵盤操作的數值欄位會與選用的視覺 picker 一起保留。",
        },
      ],
      howItWorks: [
        "在工作區輸入任一支援的色彩格式。",
        "瀏覽器會在本地完成 HEX、RGB、HSL 之間的互轉。",
        "預覽、複製操作與其他格式值會留在結果區可直接使用。",
      ],
      limits: [
        "HEX 支援 3、4、6 或 8 位；RGB、HSL 與 alpha 都有明確數值範圍。",
        "即使加入原生 color control，也必須保留鍵盤友善的替代輸入方式。",
        "結果預覽在亮色與暗色主題下都必須保持可用。",
      ],
      resultBody: "包含 alpha 的預覽、轉換值與複製操作會保持在同一個結果區。",
      resultTitle: "轉換結果",
      workspaceBody:
        "編輯 HEX、RGB 或 HSL，色彩校準台會在本地同步所有表示方式。",
      workspaceTitle: "色彩工作區",
    },
  },
};

function buildFallbackContent(
  tool: ToolMetadata,
  locale: Locale,
): ToolPageShellContent {
  if (locale === "zh-TW") {
    return {
      faq: [
        {
          question: "這個工具之後會在本地處理嗎？",
          answer:
            tool.processing === "local"
              ? "會。這個 shell 先固定頁面骨架，真正本地處理邏輯會在後續任務接上。"
              : "資料流會依工具 processing 狀態誠實揭露，不會假裝完全本地。",
        },
      ],
      howItWorks: [
        "在首屏工作區完成主要操作。",
        "把結果保留在旁邊的結果區，而不是先被長文說明打斷。",
        "最後再往下閱讀限制、FAQ 與相關工具。",
      ],
      limits: ["這個頁面先建立共用 shell，真正功能由後續工具任務接手。"],
      resultBody: "之後的工具輸出會顯示在這裡，避免工作區與結果區互相推擠。",
      resultTitle: "結果區",
      workspaceBody:
        "這個共用 shell 先把工作區放到首屏可用位置，讓實作功能時不用重排頁面結構。",
      workspaceTitle: `${tool.name["zh-Hant"]} 工作區`,
    };
  }

  return {
    faq: [
      {
        question: "Will this tool stay local?",
        answer:
          tool.processing === "local"
            ? "Yes. The shell is in place first; the real local processing logic will connect in the follow-up tool task."
            : "The final data flow will match the processing badge and must stay explicit.",
      },
    ],
    howItWorks: [
      "Complete the primary task in the first-screen workspace.",
      "Keep output in the adjacent result area instead of pushing it below long-form content.",
      "Use the lower sections for limits, FAQ, and related tools only after the main task.",
    ],
    limits: [
      "This page establishes the shared shell first. Tool-specific logic lands in the next implementation step.",
    ],
    resultBody:
      "Final output will live here so the workspace and result areas remain stable while the tool evolves.",
    resultTitle: "Result panel",
    workspaceBody:
      "This shared shell keeps the workspace in the first screen so later tool implementation can focus on behavior instead of page structure.",
    workspaceTitle: `${tool.name.en} workspace`,
  };
}

export function getToolPageShellContent(
  tool: ToolMetadata,
  locale: Locale,
): ToolPageShellContent {
  return (
    shellContentByToolId[tool.id]?.[locale] ??
    buildFallbackContent(tool, locale)
  );
}
