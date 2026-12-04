import type { Artwork, ArtworkCategory } from "./artwork";

import type { ArtworkSort } from "../utils/artworkSearch";

export interface ArtworkPage {
  items: Artwork[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface CategoryPreview {
  category: ArtworkCategory;
  artwork: Artwork;
}

export type ArtworkSearchOptions = {
  query: string;
  category: ArtworkCategory | null;
  sort: ArtworkSort;
  page: number;
};
