export const apiLocales = ["en", "zh-Hant"] as const;
export const toolCategoryIds = [
  "pdf",
  "image",
  "ocr-local-ai",
  "developer",
  "p2p-transfer",
  "minecraft",
  "study",
  "calculators",
] as const;
export const toolProcessingModes = ["local", "p2p", "server-assisted"] as const;
export const toolStatuses = [
  "available",
  "beta",
  "planned",
  "disabled",
] as const;
export const publicToolStatuses = ["available", "beta"] as const;

export type ApiLocale = (typeof apiLocales)[number];
export type ToolCategoryId = (typeof toolCategoryIds)[number];
export type ToolProcessingMode = (typeof toolProcessingModes)[number];
export type ToolStatus = (typeof toolStatuses)[number];
export type PublicToolStatus = (typeof publicToolStatuses)[number];

export type LocalizedText = Record<ApiLocale, string>;
export type ToolCategory = {
  id: ToolCategoryId;
  name: LocalizedText;
};

export type ToolMetadata = {
  category: ToolCategoryId;
  description: LocalizedText;
  featured: boolean;
  id: string;
  name: LocalizedText;
  noUpload: boolean;
  processing: ToolProcessingMode;
  slug: string;
  sortOrder: number;
  status: ToolStatus;
  tags: readonly string[];
  updatedAt: string;
};

export type ToolMetadataInput = ToolMetadata;

type ToolListOptions = {
  includeStatuses?: readonly ToolStatus[];
};

const TOOL_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const toolCategories: readonly ToolCategory[] = Object.freeze([
  {
    id: "pdf",
    name: {
      en: "PDF",
      "zh-Hant": "PDF",
    },
  },
  {
    id: "image",
    name: {
      en: "Image",
      "zh-Hant": "圖片",
    },
  },
  {
    id: "ocr-local-ai",
    name: {
      en: "OCR / Local AI",
      "zh-Hant": "OCR / 本地 AI",
    },
  },
  {
    id: "developer",
    name: {
      en: "Developer",
      "zh-Hant": "開發者",
    },
  },
  {
    id: "p2p-transfer",
    name: {
      en: "P2P Transfer",
      "zh-Hant": "P2P 傳輸",
    },
  },
  {
    id: "minecraft",
    name: {
      en: "Minecraft",
      "zh-Hant": "Minecraft",
    },
  },
  {
    id: "study",
    name: {
      en: "Study",
      "zh-Hant": "學習",
    },
  },
  {
    id: "calculators",
    name: {
      en: "Calculators",
      "zh-Hant": "計算工具",
    },
  },
]);

const toolMetadataSource = defineToolCatalog([
  {
    category: "developer",
    description: {
      en: "Format, validate, and minify JSON entirely in your browser.",
      "zh-Hant": "完全在瀏覽器中格式化、驗證與壓縮 JSON。",
    },
    featured: true,
    id: "json-formatter",
    name: {
      en: "JSON Formatter",
      "zh-Hant": "JSON Formatter",
    },
    noUpload: true,
    processing: "local",
    slug: "json-formatter",
    sortOrder: 10,
    status: "available",
    tags: [
      "json",
      "formatter",
      "validate",
      "minify",
      "developer",
      "格式化",
      "驗證",
    ],
    updatedAt: "2026-06-21",
  },
  {
    category: "developer",
    description: {
      en: "Encode or decode Base64 text locally, including Unicode content.",
      "zh-Hant": "在本地編碼或解碼 Base64 文字，包含 Unicode 內容。",
    },
    featured: true,
    id: "base64-encode-decode",
    name: {
      en: "Base64 Encode / Decode",
      "zh-Hant": "Base64 編碼／解碼",
    },
    noUpload: true,
    processing: "local",
    slug: "base64-encode-decode",
    sortOrder: 20,
    status: "available",
    tags: [
      "base64",
      "encode",
      "decode",
      "unicode",
      "developer",
      "編碼",
      "解碼",
      "utf-8",
    ],
    updatedAt: "2026-07-14",
  },
  {
    category: "developer",
    description: {
      en: "Convert HEX, RGB, HSL, and alpha values locally with a live preview.",
      "zh-Hant": "在本地互轉 HEX、RGB、HSL 與 alpha，並即時預覽色彩。",
    },
    featured: true,
    id: "color-converter",
    name: {
      en: "Color Converter",
      "zh-Hant": "色彩格式轉換器",
    },
    noUpload: true,
    processing: "local",
    slug: "color-converter",
    sortOrder: 30,
    status: "available",
    tags: [
      "color",
      "hex",
      "rgb",
      "hsl",
      "converter",
      "rgba",
      "hsla",
      "alpha",
      "opacity",
      "developer",
      "色彩",
      "透明度",
      "色碼",
      "轉換",
    ],
    updatedAt: "2026-07-14",
  },
  {
    category: "developer",
    description: {
      en: "Compare JSON documents with a browser-first workflow.",
      "zh-Hant": "以瀏覽器優先流程比對 JSON 文件。",
    },
    featured: false,
    id: "json-diff",
    name: {
      en: "JSON Diff",
      "zh-Hant": "JSON Diff",
    },
    noUpload: true,
    processing: "local",
    slug: "json-diff",
    sortOrder: 40,
    status: "planned",
    tags: ["json", "diff", "compare", "developer", "比對"],
    updatedAt: "2026-06-21",
  },
]);

export const toolMetadataCatalog = toolMetadataSource;

export function defineToolCatalog(
  source: readonly ToolMetadataInput[],
): readonly ToolMetadata[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const slugs = new Set<string>();

  const catalog = source.map((item, index) => {
    validateToolMetadata(item, index, issues);

    if (ids.has(item.id)) {
      issues.push(`tools[${index}].id duplicates "${item.id}"`);
    } else {
      ids.add(item.id);
    }

    if (slugs.has(item.slug)) {
      issues.push(`tools[${index}].slug duplicates "${item.slug}"`);
    } else {
      slugs.add(item.slug);
    }

    return Object.freeze({
      ...item,
      description: Object.freeze({ ...item.description }),
      name: Object.freeze({ ...item.name }),
      tags: Object.freeze([...item.tags]),
    });
  });

  if (issues.length > 0) {
    throw new Error(`Invalid tool metadata:\n${issues.join("\n")}`);
  }

  return Object.freeze(catalog);
}

export function getToolMetadataById(id: string): ToolMetadata | undefined {
  return toolMetadataCatalog.find((tool) => tool.id === id);
}

export function getToolMetadataBySlug(slug: string): ToolMetadata | undefined {
  return toolMetadataCatalog.find((tool) => tool.slug === slug);
}

export function listToolMetadata(
  options: ToolListOptions = {},
): readonly ToolMetadata[] {
  const statuses = options.includeStatuses ?? publicToolStatuses;
  return toolMetadataCatalog.filter((tool) => statuses.includes(tool.status));
}

export function getLatestToolMetadataUpdate(): string | null {
  const timestamps = toolMetadataCatalog.map((tool) =>
    Date.parse(tool.updatedAt),
  );

  if (timestamps.length === 0) {
    return null;
  }

  return new Date(Math.max(...timestamps)).toISOString();
}

export function isApiLocale(value: string): value is ApiLocale {
  return apiLocales.includes(value as ApiLocale);
}

export function isPublicToolStatus(value: string): value is PublicToolStatus {
  return publicToolStatuses.includes(value as PublicToolStatus);
}

export function isToolCategoryId(value: string): value is ToolCategoryId {
  return toolCategoryIds.includes(value as ToolCategoryId);
}

export function isToolStatus(value: string): value is ToolStatus {
  return toolStatuses.includes(value as ToolStatus);
}

export function getToolCategory(id: ToolCategoryId): ToolCategory {
  const category = toolCategories.find((entry) => entry.id === id);

  if (!category) {
    throw new Error(`Unknown tool category: ${id}`);
  }

  return category;
}

function validateToolMetadata(
  item: ToolMetadataInput,
  index: number,
  issues: string[],
): void {
  if (!TOOL_ID_PATTERN.test(item.id)) {
    issues.push(`tools[${index}].id must be kebab-case`);
  }

  if (!TOOL_ID_PATTERN.test(item.slug)) {
    issues.push(`tools[${index}].slug must be kebab-case`);
  }

  if (!isToolCategoryId(item.category)) {
    issues.push(`tools[${index}].category must use a known category ID`);
  }

  if (!toolProcessingModes.includes(item.processing)) {
    issues.push(`tools[${index}].processing is invalid`);
  }

  if (!toolStatuses.includes(item.status)) {
    issues.push(`tools[${index}].status is invalid`);
  }

  if (!Number.isInteger(item.sortOrder) || item.sortOrder < 0) {
    issues.push(`tools[${index}].sortOrder must be a non-negative integer`);
  }

  if (!ISO_DATE_PATTERN.test(item.updatedAt)) {
    issues.push(`tools[${index}].updatedAt must use YYYY-MM-DD`);
  }

  for (const locale of apiLocales) {
    if (!item.name[locale]?.trim()) {
      issues.push(`tools[${index}].name.${locale} is required`);
    }

    if (!item.description[locale]?.trim()) {
      issues.push(`tools[${index}].description.${locale} is required`);
    }
  }

  if (!Array.isArray(item.tags) || item.tags.length === 0) {
    issues.push(`tools[${index}].tags must contain at least one entry`);
  }
}
