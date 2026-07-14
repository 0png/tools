export const COMMAND_SEARCH_LIMIT = 8;
export const COMMAND_SEARCH_MIN_QUERY_LENGTH = 2;

export function buildCommandSearchHref(
  basePath: string,
  query: string,
): string {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return basePath;
  }

  const [pathname, existingSearch = ""] = basePath.split("?");
  const params = new URLSearchParams(existingSearch);
  params.set("q", trimmedQuery);

  const search = params.toString();
  return search ? `${pathname}?${search}` : pathname;
}

export function getNextCommandSearchIndex(
  currentIndex: number,
  totalItems: number,
  direction: "next" | "previous",
): number {
  if (totalItems <= 0) {
    return -1;
  }

  if (currentIndex < 0 || currentIndex >= totalItems) {
    return direction === "next" ? 0 : totalItems - 1;
  }

  if (direction === "next") {
    return currentIndex === totalItems - 1 ? 0 : currentIndex + 1;
  }

  return currentIndex === 0 ? totalItems - 1 : currentIndex - 1;
}

export function shouldRunCommandSearch(query: string): boolean {
  return query.trim().length >= COMMAND_SEARCH_MIN_QUERY_LENGTH;
}
