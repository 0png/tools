import {
  getLatestToolMetadataUpdate,
  getToolCategory,
  listToolMetadata,
  type ApiLocale,
  type PublicToolStatus,
  type ToolCategoryId,
  type ToolMetadata,
} from "@/lib/tools/metadata";

export const toolListSorts = ["sortOrder", "name", "updatedAt"] as const;

export type ToolListSort = (typeof toolListSorts)[number];
export type ToolListItem = {
  category: {
    id: ToolCategoryId;
    name: string;
  };
  description: string;
  featured: boolean;
  id: string;
  name: string;
  noUpload: boolean;
  processing: ToolMetadata["processing"];
  slug: string;
  sortOrder: number;
  status: ToolMetadata["status"];
  tags: readonly string[];
  updatedAt: string;
  url: string;
};

export type ToolDirectoryResponse = {
  generatedAt: string;
  items: ToolListItem[];
  locale: ApiLocale;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

export type ToolSearchResponse = {
  generatedAt: string;
  items: ToolListItem[];
  limit: number;
  locale: ApiLocale;
  query: string;
  totalItems: number;
};

type ListToolsOptions = {
  category?: ToolCategoryId;
  featured?: boolean;
  limit: number;
  locale: ApiLocale;
  page: number;
  query?: string;
  sort: ToolListSort;
  status?: PublicToolStatus;
};

type SearchToolsOptions = {
  category?: ToolCategoryId;
  limit: number;
  locale: ApiLocale;
  query: string;
};

type ToolFilterOptions = {
  category?: ToolCategoryId;
  featured?: boolean;
  status?: PublicToolStatus;
};

const SEARCH_NORMALIZE_PATTERN = /[\p{P}\p{S}]+/gu;
const WHITESPACE_PATTERN = /\s+/g;

export function listTools(options: ListToolsOptions): ToolDirectoryResponse {
  const sortedTools = getDirectoryTools(options);
  const totalItems = sortedTools.length;
  const totalPages =
    totalItems === 0 ? 0 : Math.ceil(totalItems / options.limit);
  const pageOffset = (options.page - 1) * options.limit;
  const items = sortedTools
    .slice(pageOffset, pageOffset + options.limit)
    .map((tool) => localizeTool(tool, options.locale));

  return {
    generatedAt: getLatestToolMetadataUpdate() ?? new Date().toISOString(),
    items,
    locale: options.locale,
    page: options.page,
    pageSize: options.limit,
    totalItems,
    totalPages,
  };
}

function getDirectoryTools(options: ListToolsOptions): readonly ToolMetadata[] {
  const filteredTools = getFilteredTools(options);
  const normalizedQuery = normalizeSearchText(options.query ?? "");

  if (!normalizedQuery) {
    return sortTools(filteredTools, options.locale, options.sort);
  }

  return filteredTools
    .map((tool) => ({
      score: scoreSearchMatch(tool, options.locale, normalizedQuery),
      tool,
    }))
    .filter(
      (
        entry,
      ): entry is {
        score: number;
        tool: ToolMetadata;
      } => entry.score !== null,
    )
    .sort((left, right) => compareScoredMatches(left, right, options.locale))
    .map((entry) => entry.tool);
}

export function searchTools(options: SearchToolsOptions): ToolSearchResponse {
  const normalizedQuery = normalizeSearchText(options.query);
  const filteredTools = getFilteredTools({
    category: options.category,
    featured: undefined,
    status: undefined,
  });

  const items = filteredTools
    .map((tool) => ({
      score: scoreSearchMatch(tool, options.locale, normalizedQuery),
      tool,
    }))
    .filter(
      (
        entry,
      ): entry is {
        score: number;
        tool: ToolMetadata;
      } => entry.score !== null,
    )
    .sort((left, right) => compareScoredMatches(left, right, options.locale))
    .slice(0, options.limit)
    .map((entry) => localizeTool(entry.tool, options.locale));

  return {
    generatedAt: getLatestToolMetadataUpdate() ?? new Date().toISOString(),
    items,
    limit: options.limit,
    locale: options.locale,
    query: options.query.trim(),
    totalItems: items.length,
  };
}

export function isToolListSort(value: string): value is ToolListSort {
  return toolListSorts.includes(value as ToolListSort);
}

export function normalizeSearchText(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("en-US")
    .replace(SEARCH_NORMALIZE_PATTERN, " ")
    .replace(WHITESPACE_PATTERN, " ")
    .trim();
}

function getFilteredTools(options: ToolFilterOptions) {
  return listToolMetadata(
    options.status ? { includeStatuses: [options.status] } : undefined,
  ).filter((tool) => {
    if (options.category && tool.category !== options.category) {
      return false;
    }

    if (options.featured !== undefined && tool.featured !== options.featured) {
      return false;
    }

    return true;
  });
}

function sortTools(
  tools: readonly ToolMetadata[],
  locale: ApiLocale,
  sort: ToolListSort,
): readonly ToolMetadata[] {
  return [...tools].sort((left, right) => {
    if (sort === "name") {
      return (
        compareByName(left, right, locale) || compareBySortOrder(left, right)
      );
    }

    if (sort === "updatedAt") {
      return (
        Date.parse(right.updatedAt) - Date.parse(left.updatedAt) ||
        compareBySortOrder(left, right) ||
        compareByName(left, right, locale)
      );
    }

    return (
      compareBySortOrder(left, right) || compareByName(left, right, locale)
    );
  });
}

function compareScoredMatches(
  left: { score: number; tool: ToolMetadata },
  right: { score: number; tool: ToolMetadata },
  locale: ApiLocale,
): number {
  return (
    left.score - right.score ||
    compareBySortOrder(left.tool, right.tool) ||
    compareByName(left.tool, right.tool, locale)
  );
}

function compareBySortOrder(left: ToolMetadata, right: ToolMetadata): number {
  return left.sortOrder - right.sortOrder;
}

function compareByName(
  left: ToolMetadata,
  right: ToolMetadata,
  locale: ApiLocale,
): number {
  return left.name[locale].localeCompare(right.name[locale], locale);
}

function scoreSearchMatch(
  tool: ToolMetadata,
  locale: ApiLocale,
  normalizedQuery: string,
): number | null {
  if (!normalizedQuery) {
    return null;
  }

  const category = getToolCategory(tool.category);
  const localizedName = normalizeSearchText(tool.name[locale]);
  const alternateName = normalizeSearchText(
    tool.name[locale === "en" ? "zh-Hant" : "en"],
  );
  const categoryName = normalizeSearchText(category.name[locale]);
  const alternateCategoryName = normalizeSearchText(
    category.name[locale === "en" ? "zh-Hant" : "en"],
  );
  const description = normalizeSearchText(tool.description[locale]);
  const normalizedTags = tool.tags.map((tag) => normalizeSearchText(tag));

  if (localizedName === normalizedQuery || alternateName === normalizedQuery) {
    return 0;
  }

  if (
    localizedName.startsWith(normalizedQuery) ||
    alternateName.startsWith(normalizedQuery)
  ) {
    return 1;
  }

  if (
    normalizedTags.some((tag) => tag.includes(normalizedQuery)) ||
    localizedName.includes(normalizedQuery) ||
    alternateName.includes(normalizedQuery) ||
    tool.slug.includes(normalizedQuery) ||
    tool.id.includes(normalizedQuery)
  ) {
    return 2;
  }

  if (
    categoryName.includes(normalizedQuery) ||
    alternateCategoryName.includes(normalizedQuery) ||
    tool.category.includes(normalizedQuery)
  ) {
    return 3;
  }

  if (description.includes(normalizedQuery)) {
    return 4;
  }

  return null;
}

function localizeTool(tool: ToolMetadata, locale: ApiLocale): ToolListItem {
  const category = getToolCategory(tool.category);

  return {
    category: {
      id: category.id,
      name: category.name[locale],
    },
    description: tool.description[locale],
    featured: tool.featured,
    id: tool.id,
    name: tool.name[locale],
    noUpload: tool.noUpload,
    processing: tool.processing,
    slug: tool.slug,
    sortOrder: tool.sortOrder,
    status: tool.status,
    tags: tool.tags,
    updatedAt: tool.updatedAt,
    url: locale === "zh-Hant" ? `/zh-tw/${tool.slug}/` : `/${tool.slug}/`,
  };
}
