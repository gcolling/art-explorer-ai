import { isArtworkCategory, type Artwork } from "../types/artwork";

import records from "./artworks.sample.json";

export const sampleArtworks: Artwork[] = records.map((record): Artwork => {
  if (!isArtworkCategory(record.category)) {
    throw new Error(
      `Invalid category "${record.category}" ` +
        `for artwork ${record.object_id}`,
    );
  }

  return {
    ...record,
    category: record.category,
  };
});
