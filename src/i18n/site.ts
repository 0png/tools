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
    primaryAction: string;
    secondaryAction: string;
    statusLabel: string;
    statusTitle: string;
    statsRuntime: string;
    statsTheme: string;
    statsShell: string;
    statsLocales: string;
    primitivesEyebrow: string;
    primitivesTitle: string;
    primitivesLead: string;
  };
  tools: {
    eyebrow: string;
    title: string;
    lead: string;
    statsLabel: string;
    statsUpdated: string;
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
      title: "Useful tools that stay in your browser and stay out of your way.",
      lead: "Phase 1 locks down locale routing, metadata, base layout, and reusable controls before Worker-backed search and real tool workspaces land.",
      primaryAction: "Browse tools",
      secondaryAction: "Same page in Chinese",
      statusLabel: "Phase 1 foundation",
      statusTitle:
        "Locale-aware shell, semantic controls, and privacy-first defaults are now part of the base system.",
      statsRuntime: "Astro 6 + Cloudflare",
      statsTheme: "Light / Dark / System",
      statsShell: "1280 / 1216 / 720",
      statsLocales: "2 supported locales",
      primitivesEyebrow: "Base primitives",
      primitivesTitle:
        "Controls that stay readable, focusable, and stable under translation.",
      primitivesLead:
        "Buttons, fields, cards, dialog, toast, and skeleton all share the same token system so later tool pages can compose them without re-inventing interaction states.",
    },
    tools: {
      eyebrow: "Directory scaffold",
      title: "Tools directory foundation",
      lead: "This route now uses the shared locale helpers, metadata, and primitives that later API-backed search and category filters will build on.",
      statsLabel: "Updated",
      statsUpdated: "June 21, 2026",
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
      title: "工具留在你的瀏覽器裡，介面也不來妨礙你做事。",
      lead: "Phase 1 先把 locale 路由、metadata、Base Layout 與可重用控制元件打穩，再往上接 Worker 搜尋與真正的工具工作區。",
      primaryAction: "瀏覽工具",
      secondaryAction: "切到英文同頁",
      statusLabel: "Phase 1 基礎層",
      statusTitle:
        "現在 Base system 已內建語系感知 shell、語意化控制元件與隱私優先預設。",
      statsRuntime: "Astro 6 + Cloudflare",
      statsTheme: "亮色 / 暗色 / 系統",
      statsShell: "1280 / 1216 / 720",
      statsLocales: "支援 2 種語系",
      primitivesEyebrow: "基礎元件",
      primitivesTitle: "在翻譯後仍然可讀、可聚焦、版面穩定的控制元件。",
      primitivesLead:
        "Button、Field、Card、Dialog、Toast 與 Skeleton 現在共用同一套 token，後續工具頁可以直接組裝，不必各自重造互動狀態。",
    },
    tools: {
      eyebrow: "目錄骨架",
      title: "工具目錄基礎頁",
      lead: "這條路由現在已接上共用 locale helper、metadata 與 primitives，之後 Phase 2 再往上疊 API 驅動的搜尋與分類篩選。",
      statsLabel: "更新於",
      statsUpdated: "2026 年 6 月 21 日",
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
