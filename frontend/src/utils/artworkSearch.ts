import type { Artwork, ArtworkCategory } from "../types/artwork";

export const ARTWORK_SORT_OPTIONS = [
  { value: "default", label: "Collection order" },
  { value: "title-asc", label: "Title (A–Z)" },
  { value: "title-desc", label: "Title (Z–A)" },
  { value: "date-asc", label: "Oldest first" },
  { value: "date-desc", label: "Newest first" },
] as const;

export type ArtworkSort = (typeof ARTWORK_SORT_OPTIONS)[number]["value"];

export const ARTWORKS_PER_PAGE = 8;

type ArtworkSearchOptions = {
  query: string;
  category: ArtworkCategory | null;
  sort: ArtworkSort;
  page: number;
};

type ArtworkSearchResult = {
  artworks: Artwork[];
  totalResults: number;
  totalPages: number;
  currentPage: number;
};

const titleCollator = new Intl.Collator("en", {
  sensitivity: "base",
  numeric: true,
});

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

function normalizeText(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function getSearchableText(artwork: Artwork): string {
  return normalizeText(
    [
      artwork.title,
      artwork.artist_name,
      artwork.object_name,
      artwork.object_date,
      artwork.medium,
      artwork.culture,
      artwork.period,
      artwork.dynasty,
      artwork.country,
      artwork.department,
      ...artwork.tags,
    ]
      .filter(Boolean)
      .join(" "),
  );
}

function compareDates(
  first: number | null,
  second: number | null,
  direction: 1 | -1,
): number {
  if (first === null && second === null) {
    return 0;
  }

  if (first === null) {
    return 1;
  }

  if (second === null) {
    return -1;
  }

  return (first - second) * direction;
}

function sortArtworks(artworks: Artwork[], sort: ArtworkSort): Artwork[] {
  switch (sort) {
    case "title-asc":
      return artworks.toSorted((a, b) =>
        titleCollator.compare(a.title, b.title),
      );

    case "title-desc":
      return artworks.toSorted((a, b) =>
        titleCollator.compare(b.title, a.title),
      );

    case "date-asc":
      return artworks.toSorted((a, b) =>
        compareDates(a.object_begin_date, b.object_begin_date, 1),
      );

    case "date-desc":
      return artworks.toSorted((a, b) =>
        compareDates(a.object_begin_date, b.object_begin_date, -1),
      );

    default:
      return artworks;
  }
}

export function searchArtworks(
  collection: readonly Artwork[],
  options: ArtworkSearchOptions,
): ArtworkSearchResult {
  const { query, category, sort, page } = options;

  const terms = normalizeText(query).trim().split(/\s+/).filter(Boolean);

  const filteredArtworks = collection.filter((artwork) => {
    if (category !== null && artwork.category !== category) {
      return false;
    }

    if (terms.length === 0) {
      return true;
    }

    const searchableText = getSearchableText(artwork);

    return terms.every((term) => searchableText.includes(term));
  });

  const sortedArtworks = sortArtworks(filteredArtworks, sort);

  const totalResults = sortedArtworks.length;

  const totalPages = Math.ceil(totalResults / ARTWORKS_PER_PAGE);

  const currentPage = Math.min(Math.max(1, page), Math.max(1, totalPages));

  const startIndex = (currentPage - 1) * ARTWORKS_PER_PAGE;

  const artworks = sortedArtworks.slice(
    startIndex,
    startIndex + ARTWORKS_PER_PAGE,
  );

  return {
    artworks,
    totalResults,
    totalPages,
    currentPage,
  };
}
