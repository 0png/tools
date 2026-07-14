export const locales = ["en", "zh-TW"] as const;
export const defaultLocale = "en" as const;
export const localePrefix = "/zh-tw" as const;

export type Locale = (typeof locales)[number];

type LocaleDefinition = {
  apiLocale: "en" | "zh-Hant";
  htmlLang: "en" | "zh-Hant";
  label: string;
  pathPrefix: string;
};

type SiteDictionary = {
  meta: {
    siteTitle: string;
    siteDescription: string;
    localeSwitchLabel: string;
    skipToContent: string;
  };
  nav: {
    brandSuffix: string;
    categories: string;
    currentPage: string;
    docs: string;
    home: string;
    language: string;
    tools: string;
    locale: string;
    localeLabel: string;
    menuClose: string;
    menuOpen: string;
    menuTitle: string;
    quickLinks: string;
    requestTool: string;
    search: string;
    searchAria: string;
    searchMeta: string;
  };
  footer: {
    categoriesDeveloper: string;
    copyright: string;
    docs: string;
    docsGroup: string;
    externalGroup: string;
    heading: string;
    localProcessing: string;
    primaryCta: string;
    privacy: string;
    promise: string;
    requestTool: string;
    secondaryCta: string;
    terms: string;
    tools: string;
    toolsGroup: string;
    trustLine: string;
  };
  pages: {
    docs: {
      eyebrow: string;
      lead: string;
      pageNavNext: string;
      pageNavPrev: string;
      sectionLabel: string;
      titleShort: string;
      title: string;
    };
    localProcessing: {
      eyebrow: string;
      lead: string;
      pageNavNext: string;
      pageNavPrev: string;
      sectionLabel: string;
      titleShort: string;
      title: string;
    };
    privacy: {
      eyebrow: string;
      lead: string;
      title: string;
    };
    requestTool: {
      eyebrow: string;
      lead: string;
      title: string;
    };
    terms: {
      eyebrow: string;
      lead: string;
      title: string;
    };
  };
  home: {
    eyebrow: string;
    title: string;
    lead: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchHint: string;
    searchHelper: string;
    searchMeta: string;
    primaryAction: string;
    secondaryAction: string;
    promiseLocal: string;
    promiseNoLogin: string;
    promiseNoAds: string;
    flowEyebrow: string;
    flowTitle: string;
    flowLead: string;
    flowBrowser: string;
    flowWorker: string;
    flowNoUpload: string;
    flowResult: string;
    flowStageLabel: string;
    flowLocalLabel: string;
    flowLookupLabel: string;
    flowBoundaryLabel: string;
    flowInputLabel: string;
    flowOutputLabel: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredLead: string;
    featuredAction: string;
    trustEyebrow: string;
    trustTitle: string;
    trustLead: string;
    trustPrimaryTitle: string;
    trustPrimaryBody: string;
    trustWorkerTitle: string;
    trustWorkerBody: string;
    trustExceptionsTitle: string;
    trustExceptionsBody: string;
    trustDocs: string;
  };
  commandSearch: {
    browseAll: string;
    clearQuery: string;
    close: string;
    emptyAction: string;
    emptyBody: string;
    emptyTitle: string;
    errorBody: string;
    errorRetry: string;
    errorTitle: string;
    helper: string;
    inputLabel: string;
    loading: string;
    requestTool: string;
    resultsLabel: string;
    resultsSummary: string;
    shortcut: string;
    startBody: string;
    startTitle: string;
    title: string;
  };
  tools: {
    eyebrow: string;
    title: string;
    lead: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchButton: string;
    allCategories: string;
    filtersLabel: string;
    resultSummary: string;
    resultSummaryQuery: string;
    emptyTitle: string;
    emptyBody: string;
    emptyAction: string;
    loadingTitle: string;
    loadingBody: string;
    errorTitle: string;
    errorBody: string;
    errorRetry: string;
    previousPage: string;
    nextPage: string;
    pageLabel: string;
    noUpload: string;
    localProcessing: string;
    p2pProcessing: string;
    assistedProcessing: string;
    statusAvailable: string;
    statusBeta: string;
    updatedLabel: string;
  };
  primitiveShowcase: {
    fieldLabel: string;
    fieldHelper: string;
    textareaLabel: string;
    textareaHelper: string;
    selectLabel: string;
    selectHelper: string;
    selectPlaceholder: string;
    selectOptionLocal: string;
    selectOptionP2P: string;
    selectOptionServerAssisted: string;
    dialogTitle: string;
    dialogBody: string;
    toastTitle: string;
    toastBody: string;
    badgeLocal: string;
    badgeNoUpload: string;
    badgeBeta: string;
    cardTitle: string;
    cardBody: string;
    primaryButton: string;
    secondaryButton: string;
    ghostButton: string;
    iconButtonLabel: string;
    loadingButton: string;
    errorText: string;
    optional: string;
    required: string;
    tooltip: string;
  };
};

export const localeDefinitions: Record<Locale, LocaleDefinition> = {
  en: {
    apiLocale: "en",
    htmlLang: "en",
    label: "English",
    pathPrefix: "",
  },
  "zh-TW": {
    apiLocale: "zh-Hant",
    htmlLang: "zh-Hant",
    label: "繁體中文",
    pathPrefix: localePrefix,
  },
};

export const siteCopy: Record<Locale, SiteDictionary> = {
  en: {
    meta: {
      siteTitle: "0png / tools",
      siteDescription: "Privacy-first browser tools built to finish real work.",
      localeSwitchLabel: "Switch language",
      skipToContent: "Skip to content",
    },
    nav: {
      brandSuffix: "/ tools",
      categories: "Categories",
      currentPage: "Current page",
      docs: "Docs",
      home: "Home",
      language: "Language",
      tools: "Tools",
      locale: "繁中",
      localeLabel: "EN",
      menuClose: "Close navigation",
      menuOpen: "Open navigation",
      menuTitle: "Navigation",
      quickLinks: "Quick links",
      requestTool: "Request a Tool",
      search: "Search",
      searchAria: "Search tools",
      searchMeta: "Open the directory and command search shell",
    },
    footer: {
      categoriesDeveloper: "Developer tools",
      copyright: "ALL RIGHTS RESERVED.",
      docs: "Docs",
      docsGroup: "Guides",
      externalGroup: "Elsewhere",
      heading: "Useful tools, built by 0png.",
      localProcessing: "Local processing",
      primaryCta: "View source on GitHub",
      privacy: "Privacy",
      promise: "Private tools, worker-first discovery, and no dead weight.",
      requestTool: "Request a Tool",
      secondaryCta: "Request a tool",
      terms: "Terms",
      tools: "Tools",
      toolsGroup: "Build",
      trustLine: "LOCAL FIRST · NO LOGIN · NO ADS",
    },
    pages: {
      docs: {
        eyebrow: "Docs scaffold",
        lead: "This placeholder documents the same routes that Navbar and Footer now expose, so the navigation system can point to real pages before the full docs shell lands.",
        pageNavNext: "Local processing",
        pageNavPrev: "Documentation foundation",
        sectionLabel: "On this page",
        titleShort: "Docs",
        title: "Documentation foundation",
      },
      localProcessing: {
        eyebrow: "Privacy note",
        lead: "Core tools are designed to process content in the browser whenever possible. Worker APIs coordinate search, metadata, and request flows without becoming a fallback file processor.",
        pageNavNext: "Documentation foundation",
        pageNavPrev: "Documentation foundation",
        sectionLabel: "On this page",
        titleShort: "Local processing",
        title: "How local processing works",
      },
      privacy: {
        eyebrow: "Privacy placeholder",
        lead: "The final policy will align with the actual Worker, analytics, and tool data flow. This route exists now so primary and secondary navigation can link to a real destination.",
        title: "Privacy overview",
      },
      requestTool: {
        eyebrow: "Request flow",
        lead: "The full form lands in Phase 5. For now this page anchors the global request route and explains that requests will be proxied through the Worker instead of exposing any webhook on the client.",
        title: "Request a tool",
      },
      terms: {
        eyebrow: "Terms placeholder",
        lead: "The legal copy will arrive once the docs and request flow are complete. The route is live now so Navbar and Footer can expose the final information architecture early.",
        title: "Terms of use",
      },
    },
    home: {
      eyebrow: "Private tools, without the nonsense.",
      title: "Find the tool fast, keep the work local, and get out again.",
      lead: "Search-first access for browser tools that finish the job without uploads, logins, or fake product theater.",
      searchLabel: "Search tools",
      searchPlaceholder: "JSON formatter, Base64, color converter...",
      searchHint: "Ctrl + K",
      searchHelper:
        "Type a tool name now, or jump into the full directory with your current query intact.",
      searchMeta: "Core promises",
      primaryAction: "Browse tools",
      secondaryAction:
        "Start with one search field. The rest of the homepage can wait below the fold.",
      promiseLocal: "Local first",
      promiseNoLogin: "No login",
      promiseNoAds: "No ads",
      flowEyebrow: "Workbench view",
      flowTitle: "Browser does the heavy work. Worker only coordinates lookup.",
      flowLead:
        "The first screen shows the rule up front: discover with the Worker, process in the browser, keep uploads out of the critical path.",
      flowBrowser: "Browser workspace",
      flowWorker: "Worker search index",
      flowNoUpload: "No file upload in this flow",
      flowResult: "Result back on device",
      flowStageLabel: "Local data path",
      flowLocalLabel: "On device",
      flowLookupLabel: "Lookup only",
      flowBoundaryLabel: "Local boundary",
      flowInputLabel: "Input",
      flowOutputLabel: "Output",
      featuredEyebrow: "Featured tools",
      featuredTitle:
        "A fixed bento layout for the tools most people need first.",
      featuredLead:
        "The homepage uses a stable 8+4 then 4+4+4 rhythm so cards scan quickly instead of reshuffling into marketing noise.",
      featuredAction: "Browse the full directory",
      trustEyebrow: "Trust and boundaries",
      trustTitle: "Local processing is the default, not a blanket claim.",
      trustLead:
        "The browser handles the actual content work. Worker endpoints stay limited to discovery, anonymous counts, request proxying, and WebRTC signaling.",
      trustPrimaryTitle: "Browser handles content",
      trustPrimaryBody:
        "Formatting, conversion, previews, and downloads stay in your browser whenever the tool is marked local.",
      trustWorkerTitle: "Worker coordinates metadata",
      trustWorkerBody:
        "Directory search, localized metadata, request validation, and coarse usage counts go through the Worker without becoming a file-processing fallback.",
      trustExceptionsTitle: "Clear exceptions",
      trustExceptionsBody:
        "Tool requests may reach Discord through a Worker proxy, usage counts are anonymous, and future P2P flows only use signaling metadata.",
      trustDocs: "Read local processing notes",
    },
    commandSearch: {
      browseAll: "Browse all results",
      clearQuery: "Clear search",
      close: "Close command search",
      emptyAction:
        "Try another keyword, or request the tool you expected to find.",
      emptyBody:
        "Search matches names, tags, categories, and descriptions. No static client fallback is used.",
      emptyTitle: "No matching tools yet.",
      errorBody:
        "The Worker search request failed. You can retry or open the full directory instead.",
      errorRetry: "Retry search",
      errorTitle: "Search is temporarily unavailable.",
      helper:
        "Use arrow keys to move, Enter to open, and Escape to close the panel.",
      inputLabel: "Search tools",
      loading: "Searching tools…",
      requestTool: "Request a tool",
      resultsLabel: "Search results",
      resultsSummary: "{count} results",
      shortcut: "Ctrl + K",
      startBody:
        "Type at least two characters to ask the Worker for up to eight matching tools.",
      startTitle: "Search the directory from anywhere.",
      title: "Command Search",
    },
    tools: {
      eyebrow: "Tool directory",
      title: "Find a tool without hunting through filler.",
      lead: "Search the Worker-backed directory, narrow by category, and keep shareable URLs for the exact state you are looking at.",
      searchLabel: "Search the directory",
      searchPlaceholder: "Search names, categories, and tags",
      searchButton: "Search tools",
      allCategories: "All categories",
      filtersLabel: "Filter by category",
      resultSummary: "{count} tools",
      resultSummaryQuery: "{count} matches for “{query}”",
      emptyTitle: "No tools matched this view.",
      emptyBody:
        "Try a broader keyword or switch back to all categories. The directory does not fall back to static client-side search.",
      emptyAction: "Clear filters",
      loadingTitle: "Refreshing results…",
      loadingBody:
        "The directory is asking the Worker for the latest filtered list.",
      errorTitle: "Directory results are temporarily unavailable.",
      errorBody:
        "The Worker request failed. You can retry this view or reload the page without losing the URL state.",
      errorRetry: "Retry",
      previousPage: "Previous",
      nextPage: "Next",
      pageLabel: "Page {page} of {total}",
      noUpload: "No upload",
      localProcessing: "Local processing",
      p2pProcessing: "Direct P2P",
      assistedProcessing: "Server-assisted",
      statusAvailable: "Available",
      statusBeta: "Beta",
      updatedLabel: "Updated",
    },
    primitiveShowcase: {
      fieldLabel: "Tool name",
      fieldHelper:
        "Stable labels stay visible and keep enough room for longer translations.",
      textareaLabel: "Why this tool matters",
      textareaHelper: "Error, helper, and loading states keep layout stable.",
      selectLabel: "Processing mode",
      selectHelper: "Localized option labels reuse the same locale dictionary.",
      selectPlaceholder: "Select one",
      selectOptionLocal: "Local processing",
      selectOptionP2P: "Direct P2P",
      selectOptionServerAssisted: "Server-assisted",
      dialogTitle: "Command Search shell",
      dialogBody:
        "Dialog, toast, and skeleton exist now so later phases can plug in real data without inventing new primitives.",
      toastTitle: "Copied",
      toastBody:
        "Short confirmations use status text instead of fake progress bars.",
      badgeLocal: "Local processing",
      badgeNoUpload: "No upload",
      badgeBeta: "Beta",
      cardTitle: "Shared workspace card",
      cardBody:
        "Card padding, labels, and action spacing now follow one system across locales and themes.",
      primaryButton: "Primary action",
      secondaryButton: "Secondary action",
      ghostButton: "Ghost action",
      iconButtonLabel: "Open privacy details",
      loadingButton: "Saving",
      errorText: "Explain the failure next to the related field.",
      optional: "Optional",
      required: "Required",
      tooltip: "Opens more details",
    },
  },
  "zh-TW": {
    meta: {
      siteTitle: "0png / tools",
      siteDescription: "以隱私優先為前提、真的拿來做事的瀏覽器工具站。",
      localeSwitchLabel: "切換語言",
      skipToContent: "跳到主要內容",
    },
    nav: {
      brandSuffix: "/ tools",
      categories: "分類",
      currentPage: "目前頁面",
      docs: "文件",
      home: "首頁",
      language: "語言",
      tools: "工具",
      locale: "EN",
      localeLabel: "繁中",
      menuClose: "關閉導覽",
      menuOpen: "打開導覽",
      menuTitle: "網站導覽",
      quickLinks: "快速連結",
      requestTool: "需求工具",
      search: "搜尋",
      searchAria: "搜尋工具",
      searchMeta: "前往工具目錄與搜尋入口",
    },
    footer: {
      categoriesDeveloper: "開發者工具",
      copyright: "版權所有。",
      docs: "文件",
      docsGroup: "說明",
      externalGroup: "站外",
      heading: "真正實用的工具，由 0png 製作。",
      localProcessing: "本地處理",
      primaryCta: "到 GitHub 看原始碼",
      privacy: "隱私",
      promise: "隱私優先、Worker 先行的工具站，不塞多餘包袱。",
      requestTool: "需求工具",
      secondaryCta: "提出工具需求",
      terms: "條款",
      tools: "工具",
      toolsGroup: "工具",
      trustLine: "本地優先 · 不用登入 · 沒有廣告",
    },
    pages: {
      docs: {
        eyebrow: "文件骨架",
        lead: "這個佔位頁先把 Navbar 與 Footer 對外暴露的文件路由接成真實頁面，之後再接上完整 docs shell。",
        pageNavNext: "本地處理",
        pageNavPrev: "文件基礎頁",
        sectionLabel: "本頁內容",
        titleShort: "文件",
        title: "文件基礎頁",
      },
      localProcessing: {
        eyebrow: "隱私說明",
        lead: "核心工具會盡量把內容留在瀏覽器中處理。Worker API 只負責搜尋、metadata 與需求流程的協調，不作為檔案處理備援。",
        pageNavNext: "文件基礎頁",
        pageNavPrev: "文件基礎頁",
        sectionLabel: "本頁內容",
        titleShort: "本地處理",
        title: "本地處理如何運作",
      },
      privacy: {
        eyebrow: "隱私佔位頁",
        lead: "正式隱私政策會跟實際的 Worker、匿名統計與工具資料流完全對齊。現在先把路由建立好，讓主要與次要導覽都能指向真實頁面。",
        title: "隱私說明",
      },
      requestTool: {
        eyebrow: "需求流程",
        lead: "完整表單會在 Phase 5 實作。現在先用這頁固定全站的 request route，並說明需求提交會經過 Worker proxy，不會把 webhook 暴露在前端。",
        title: "提出工具需求",
      },
      terms: {
        eyebrow: "條款佔位頁",
        lead: "法律文案會在 docs 與 request flow 完整後補齊。現在先讓 Navbar 與 Footer 能提早對應到最終資訊架構。",
        title: "使用條款",
      },
    },
    home: {
      eyebrow: "實用工具，不搞多餘的。",
      title: "先找到工具，工作留在本機，做完就離開。",
      lead: "首頁先把搜尋放到最前面，讓你用瀏覽器工具完成工作，不被上傳、登入或多餘包裝打斷。",
      searchLabel: "搜尋工具",
      searchPlaceholder: "搜尋 JSON formatter、Base64、color converter…",
      searchHint: "Ctrl + K",
      searchHelper: "現在就輸入工具名稱，或帶著目前查詢直接進完整目錄。",
      searchMeta: "核心承諾",
      primaryAction: "瀏覽工具",
      secondaryAction: "首屏只保留一個主要焦點，其餘內容在下方接續展開。",
      promiseLocal: "本地優先",
      promiseNoLogin: "不用登入",
      promiseNoAds: "沒有廣告",
      flowEyebrow: "工作台視角",
      flowTitle: "Browser 做重處理，Worker 只負責協調搜尋。",
      flowLead:
        "第一屏先把規則說清楚：用 Worker 找工具、在瀏覽器完成處理，核心流程不把檔案上傳出去。",
      flowBrowser: "瀏覽器工作區",
      flowWorker: "Worker 搜尋索引",
      flowNoUpload: "這條流程不含檔案上傳",
      flowResult: "結果留在裝置上",
      flowStageLabel: "本機資料路徑",
      flowLocalLabel: "裝置內",
      flowLookupLabel: "僅查詢",
      flowBoundaryLabel: "本機邊界",
      flowInputLabel: "輸入",
      flowOutputLabel: "輸出",
      featuredEyebrow: "精選工具",
      featuredTitle: "用固定 bento 節奏，先把最常用的工具放在前面。",
      featuredLead:
        "首頁精選區固定採 8+4 再接 4+4+4 的版型，讓掃描順序穩定，不把工具卡做成行銷拼貼。",
      featuredAction: "瀏覽完整目錄",
      trustEyebrow: "信任與邊界",
      trustTitle: "本地處理是預設，不是拿來含糊帶過的口號。",
      trustLead:
        "真正的內容處理由瀏覽器負責。Worker 只保留在工具發現、匿名計數、需求代理與 WebRTC signaling 這些協調用途。",
      trustPrimaryTitle: "瀏覽器處理內容",
      trustPrimaryBody:
        "只要工具標示為本地處理，格式化、轉換、預覽與下載都會留在你的瀏覽器裡完成。",
      trustWorkerTitle: "Worker 協調 metadata",
      trustWorkerBody:
        "工具目錄搜尋、多語 metadata、需求驗證與粗粒度使用計數會經過 Worker，但不會把它變成檔案處理備援。",
      trustExceptionsTitle: "例外要講清楚",
      trustExceptionsBody:
        "工具需求可能經由 Worker proxy 送到 Discord、使用計數維持匿名，未來 P2P 流程也只交換 signaling metadata。",
      trustDocs: "閱讀本地處理說明",
    },
    commandSearch: {
      browseAll: "看完整結果",
      clearQuery: "清除搜尋",
      close: "關閉 Command Search",
      emptyAction: "換個關鍵字，或直接提出你原本預期會有的工具。",
      emptyBody: "搜尋會比對名稱、標籤、分類與描述，不會偷偷退回前端靜態資料。",
      emptyTitle: "目前沒有符合的工具。",
      errorBody:
        "Worker 搜尋請求暫時失敗。你可以重試，或直接打開完整工具目錄。",
      errorRetry: "重新搜尋",
      errorTitle: "搜尋暫時不可用。",
      helper: "使用上下鍵移動、Enter 開啟，Esc 關閉面板。",
      inputLabel: "搜尋工具",
      loading: "正在搜尋工具…",
      requestTool: "提出工具需求",
      resultsLabel: "搜尋結果",
      resultsSummary: "共 {count} 筆結果",
      shortcut: "Ctrl + K",
      startBody: "至少輸入兩個字元後，Worker 會回傳最多 8 筆相符工具。",
      startTitle: "在任何頁面都能直接搜尋目錄。",
      title: "Command Search",
    },
    tools: {
      eyebrow: "工具目錄",
      title: "不要先逛行銷頁，直接找到要用的工具。",
      lead: "用 Worker 支援的工具目錄搜尋、分類與分頁，並保留可分享、可返回的 URL 狀態。",
      searchLabel: "搜尋工具目錄",
      searchPlaceholder: "搜尋名稱、分類與標籤",
      searchButton: "搜尋工具",
      allCategories: "全部分類",
      filtersLabel: "依分類篩選",
      resultSummary: "共 {count} 個工具",
      resultSummaryQuery: "「{query}」共有 {count} 筆結果",
      emptyTitle: "這個條件下目前沒有工具。",
      emptyBody:
        "你可以改用更寬鬆的關鍵字，或切回全部分類。這裡不會偷偷退回前端靜態搜尋。",
      emptyAction: "清除篩選",
      loadingTitle: "正在更新結果…",
      loadingBody: "工具目錄正在向 Worker 取得最新的篩選結果。",
      errorTitle: "工具目錄暫時不可用。",
      errorBody:
        "Worker 請求失敗了。你可以重試目前這個視圖，或重新整理頁面而不丟失 URL 狀態。",
      errorRetry: "重試",
      previousPage: "上一頁",
      nextPage: "下一頁",
      pageLabel: "第 {page} / {total} 頁",
      noUpload: "不上傳",
      localProcessing: "本地處理",
      p2pProcessing: "直接 P2P",
      assistedProcessing: "伺服器輔助",
      statusAvailable: "可用",
      statusBeta: "測試中",
      updatedLabel: "更新於",
    },
    primitiveShowcase: {
      fieldLabel: "工具名稱",
      fieldHelper:
        "固定顯示的標籤能在中英文切換後維持可讀，也保留較長詞組的空間。",
      textareaLabel: "為什麼需要這個工具",
      textareaHelper: "錯誤、輔助與 loading 狀態會共用版面，不讓內容跳動。",
      selectLabel: "處理模式",
      selectHelper: "選項文字也走同一份 locale dictionary。",
      selectPlaceholder: "請選擇",
      selectOptionLocal: "本地處理",
      selectOptionP2P: "直接 P2P",
      selectOptionServerAssisted: "伺服器輔助",
      dialogTitle: "Command Search 容器",
      dialogBody:
        "Dialog、Toast 與 Skeleton 先到位，後續 phase 接真實資料時就不需要再臨時發明新元件。",
      toastTitle: "已複製",
      toastBody: "短暫確認使用明確狀態文字，不製造假的進度條。",
      badgeLocal: "本地處理",
      badgeNoUpload: "不上傳",
      badgeBeta: "測試中",
      cardTitle: "共用工作區卡片",
      cardBody:
        "Card 內距、標籤與操作區節奏現在在不同語系與主題下都走同一套規則。",
      primaryButton: "主要操作",
      secondaryButton: "次要操作",
      ghostButton: "文字操作",
      iconButtonLabel: "打開隱私細節",
      loadingButton: "儲存中",
      errorText: "錯誤訊息應直接放在對應欄位旁邊。",
      optional: "選填",
      required: "必填",
      tooltip: "開啟更多說明",
    },
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function resolveLocale(value: string | undefined): Locale {
  if (value && isLocale(value)) {
    return value;
  }

  return defaultLocale;
}

export function getHtmlLang(locale: Locale): LocaleDefinition["htmlLang"] {
  return localeDefinitions[resolveLocale(locale)].htmlLang;
}

export function getApiLocale(locale: Locale): LocaleDefinition["apiLocale"] {
  return localeDefinitions[resolveLocale(locale)].apiLocale;
}

export function getSiteUrl(): URL {
  const configuredUrl =
    import.meta.env.PUBLIC_SITE_URL || "https://tools.0png.dev";
  return new URL(configuredUrl);
}

export function getCopy(locale: Locale): SiteDictionary {
  return siteCopy[resolveLocale(locale)];
}

function normalizePathname(pathname: string): string {
  if (!pathname) {
    return "/";
  }

  if (pathname === "/") {
    return pathname;
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function stripLocalePrefix(pathname: string): string {
  const normalizedPathname = normalizePathname(pathname);

  if (
    normalizedPathname === localePrefix ||
    normalizedPathname === `${localePrefix}/`
  ) {
    return "/";
  }

  if (normalizedPathname.startsWith(`${localePrefix}/`)) {
    return normalizePathname(normalizedPathname.slice(localePrefix.length));
  }

  return normalizedPathname;
}

export function localizePath(pathname: string, locale: Locale): string {
  const basePath = stripLocalePrefix(pathname);

  if (resolveLocale(locale) === defaultLocale) {
    return basePath;
  }

  return basePath === "/" ? `${localePrefix}/` : `${localePrefix}${basePath}`;
}

export function detectLocaleFromPathname(pathname: string): Locale {
  const normalizedPathname = normalizePathname(pathname).toLowerCase();
  return normalizedPathname === localePrefix ||
    normalizedPathname.startsWith(`${localePrefix}/`)
    ? "zh-TW"
    : defaultLocale;
}

export function buildLocaleSwitchPath(
  pathname: string,
  targetLocale: Locale,
  search = "",
): string {
  const localizedPath = localizePath(pathname, targetLocale);
  return search ? `${localizedPath}${search}` : localizedPath;
}

export function formatLocaleDate(
  locale: Locale,
  value: Date | number | string,
  options?: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(resolveLocale(locale), options).format(
    new Date(value),
  );
}

export function formatLocaleNumber(
  locale: Locale,
  value: number,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(resolveLocale(locale), options).format(value);
}

type AlternateLink = {
  href: string;
  hrefLang: string;
  locale: Locale;
};

export type PageMetadata = {
  canonical: string;
  description: string;
  htmlLang: "en" | "zh-Hant";
  locale: Locale;
  title: string;
  alternates: AlternateLink[];
};

type BuildPageMetadataInput = {
  availableLocales?: readonly Locale[];
  description: string;
  locale: Locale;
  pathname: string;
  search?: string;
  title: string;
};

export function buildPageMetadata({
  availableLocales = locales,
  description,
  locale,
  pathname,
  search = "",
  title,
}: BuildPageMetadataInput): PageMetadata {
  const resolvedLocale = resolveLocale(locale);
  const siteUrl = getSiteUrl();
  const canonicalPath = localizePath(pathname, resolvedLocale);
  const canonical = new URL(`${canonicalPath}${search}`, siteUrl).toString();
  const alternates = availableLocales.map((alternateLocale) => ({
    href: new URL(
      buildLocaleSwitchPath(pathname, alternateLocale, search),
      siteUrl,
    ).toString(),
    hrefLang: getHtmlLang(alternateLocale),
    locale: alternateLocale,
  }));

  return {
    alternates,
    canonical,
    description,
    htmlLang: getHtmlLang(resolvedLocale),
    locale: resolvedLocale,
    title,
  };
}
