import { ArtworkCategory } from "../types/artwork";

export const ARTWORK_CATEGORY_LABELS: Record<ArtworkCategory, string> = {
  [ArtworkCategory.Painting]: "Paintings",
  [ArtworkCategory.Sculpture]: "Sculptures",
  [ArtworkCategory.Drawing]: "Drawings",
  [ArtworkCategory.Print]: "Prints",
  [ArtworkCategory.Photography]: "Photography",
  [ArtworkCategory.Textiles]: "Textiles",
  [ArtworkCategory.ArchitecturalArt]: "Architectural Art",
  [ArtworkCategory.ManuscriptsBooks]: "Manuscripts & Books",
  [ArtworkCategory.DesignCommercialArt]: "Design & Commercial Art",
};
