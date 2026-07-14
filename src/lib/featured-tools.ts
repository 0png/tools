export const FEATURED_BENTO_LAYOUT = [
  { columnSpan: 8, key: "feature" },
  { columnSpan: 4, key: "compact-a" },
  { columnSpan: 4, key: "compact-b" },
  { columnSpan: 4, key: "compact-c" },
  { columnSpan: 4, key: "compact-d" },
  { columnSpan: 4, key: "compact-e" },
] as const;

export function getFeaturedColumnSpan(index: number): 4 | 8 {
  return FEATURED_BENTO_LAYOUT[index]?.columnSpan ?? 4;
}
