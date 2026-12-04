export const ARTWORK_SORT_OPTIONS = [
  { value: "default", label: "Collection order" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "title-desc", label: "Title (Z–A)" },
  { value: "date-asc", label: "Oldest first" },
  { value: "date-desc", label: "Newest first" },
] as const;

export type ArtworkSort = (typeof ARTWORK_SORT_OPTIONS)[number]["value"];

export const ARTWORKS_PER_PAGE = 8;
export const MAX_SEARCH_QUERY_LENGTH = 200;

export function isArtworkSort(value: unknown): value is ArtworkSort {
  return ARTWORK_SORT_OPTIONS.some((option) => option.value === value);
}

export function parsePage(value: string | null): number {
  if (value === null || !/^[1-9]\d*$/.test(value)) {
    return 1;
  }

  const page = Number(value);

  return Number.isSafeInteger(page) ? page : 1;
}

export function normalizeSearchQuery(value: string): string {
  return Array.from(value.trim()).slice(0, MAX_SEARCH_QUERY_LENGTH).join("");
}
