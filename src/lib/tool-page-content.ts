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
          question: "Will Unicode text be supported?",
          answer:
            "Yes. The tool implementation in T4.3 is expected to preserve Unicode round-trips instead of assuming ASCII-only input.",
        },
        {
          question: "Can I swap encoded and decoded values?",
          answer:
            "Yes. The shell already reserves space for input, result, and follow-up actions so swap and copy controls can land without layout churn.",
        },
      ],
      howItWorks: [
        "Enter plain text or Base64 text in the workspace.",
        "Choose encode or decode without leaving the page or sending content to the server.",
        "Keep the result visible for copy, download, or another pass.",
      ],
      limits: [
        "The actual encoder/decoder logic arrives in T4.3.",
        "Invalid Base64 input will surface as a local validation error, not a silent failure.",
        "The tool must preserve content locally and avoid network dependency for core flow.",
      ],
      resultBody:
        "Encoded or decoded text will live here, with room for copy, download, and swap-related follow-up actions.",
      resultTitle: "Encoded / decoded output",
      workspaceBody:
        "This shell reserves the exact workspace/result rhythm needed for the real Base64 tool without mixing it into long-form copy below the fold.",
      workspaceTitle: "Base64 workspace",
    },
    "zh-TW": {
      faq: [
        {
          question: "會支援 Unicode 文字嗎？",
          answer:
            "會。T4.3 的實作會以 Unicode round-trip 正確為前提，不只是假設 ASCII。",
        },
        {
          question: "之後可以交換編碼前後內容嗎？",
          answer:
            "可以。這個 shell 已先保留 input、result 與後續操作的位置，之後接 swap/copy 時不需要重排版面。",
        },
      ],
      howItWorks: [
        "在工作區輸入原文或 Base64 文字。",
        "直接選擇 encode 或 decode，不必離頁，也不會把內容送到伺服器。",
        "結果會保留在結果區，方便複製、下載或再處理一次。",
      ],
      limits: [
        "真正的編解碼邏輯會在 T4.3 補上。",
        "無效的 Base64 輸入會以本地驗證錯誤呈現，不會靜默失敗。",
        "核心流程必須保持本地處理，不能依賴網路才能使用。",
      ],
      resultBody:
        "之後的編碼或解碼結果會放在這裡，並接上複製、下載與 swap 後續操作。",
      resultTitle: "編碼 / 解碼結果",
      workspaceBody:
        "這個共用 shell 先把 Base64 工具需要的工作區與結果節奏定下來，不讓真功能被下方 SEO 文案打斷。",
      workspaceTitle: "Base64 工作區",
    },
  },
  "color-converter": {
    en: {
      faq: [
        {
          question: "Will the final tool support HEX, RGB, and HSL?",
          answer:
            "Yes. T4.4 will connect bidirectional conversion, alpha handling, and preview states to this shell.",
        },
        {
          question: "Is a browser color input required?",
          answer:
            "No. The final tool will keep keyboard-friendly numeric fields alongside any visual picker.",
        },
      ],
      howItWorks: [
        "Enter any supported color format in the workspace.",
        "The browser converts values across HEX, RGB, and HSL locally.",
        "Preview, copy actions, and alternate formats remain visible in the result area.",
      ],
      limits: [
        "This shell goes live first; actual conversion logic arrives in T4.4.",
        "Keyboard-friendly input remains mandatory even if a native color control is added.",
        "Result preview must stay usable in both light and dark themes.",
      ],
      resultBody:
        "Color previews, converted values, and copy actions will live in this result area once the actual converter is connected.",
      resultTitle: "Converted values",
      workspaceBody:
        "The shell already reserves room for input fields, options, and result preview so the final converter can stay compact and task-first.",
      workspaceTitle: "Color workspace",
    },
    "zh-TW": {
      faq: [
        {
          question: "最後會支援 HEX、RGB、HSL 嗎？",
          answer:
            "會。T4.4 會把雙向轉換、alpha 與 preview 狀態接到這個 shell 上。",
        },
        {
          question: "一定要靠瀏覽器 color input 嗎？",
          answer:
            "不用。最終工具仍會保留可鍵盤操作的數值欄位，不會只依賴視覺 picker。",
        },
      ],
      howItWorks: [
        "在工作區輸入任一支援的色彩格式。",
        "瀏覽器會在本地完成 HEX、RGB、HSL 之間的互轉。",
        "預覽、複製操作與其他格式值會留在結果區可直接使用。",
      ],
      limits: [
        "目前先完成 shell，真正轉換邏輯會在 T4.4 接上。",
        "即使加入原生 color control，也必須保留鍵盤友善的替代輸入方式。",
        "結果預覽在亮色與暗色主題下都必須保持可用。",
      ],
      resultBody:
        "當真正 converter 接上後，色彩預覽、轉換值與複製操作會放在這個結果區。",
      resultTitle: "轉換結果",
      workspaceBody:
        "這個 shell 先替 color converter 保留輸入欄位、選項與結果預覽的位置，讓最終介面維持緊湊、以任務為先。",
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
