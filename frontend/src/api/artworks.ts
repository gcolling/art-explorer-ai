import type { ArtworkSearchOptions } from "../types/artworkApi";

import { ARTWORKS_PER_PAGE } from "../utils/artworkSearch";

const ARTWORKS_PATH = "/api/artworks";

export const FEATURED_ARTWORKS_PATH = `${ARTWORKS_PATH}/featured`;

export const CATEGORY_PREVIEWS_PATH = `${ARTWORKS_PATH}/categories`;

export function getArtworkPath(objectId: number): string {
  return `${ARTWORKS_PATH}/${objectId}`;
}

export function getRelatedArtworksPath(objectId: number): string {
  return `${getArtworkPath(objectId)}/related`;
}

export function getArtworkSearchPath({
  query,
  category,
  sort,
  page,
}: ArtworkSearchOptions): string {
  const params = new URLSearchParams();

  if (query) {
    params.set("q", query);
  }

  if (category !== null) {
    params.set("category", category);
  }

  if (sort !== "default") {
    params.set("sort", sort);
  }

  params.set("page", String(page));
  params.set("page_size", String(ARTWORKS_PER_PAGE));

  return `${ARTWORKS_PATH}?${params.toString()}`;
}
