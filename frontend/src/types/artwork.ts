export const ArtworkCategory = {
  Painting: "painting",
  Sculpture: "sculpture",
  Drawing: "drawing",
  Print: "print",
  Photography: "photography",
  Textiles: "textiles",
  ArchitecturalArt: "architectural_art",
  ManuscriptsBooks: "manuscripts_books",
  DesignCommercialArt: "design_commercial_art",
} as const;

export type ArtworkCategory =
  (typeof ArtworkCategory)[keyof typeof ArtworkCategory];

export function isArtworkCategory(value: unknown): value is ArtworkCategory {
  return Object.values(ArtworkCategory).some((category) => category === value);
}

export interface Artwork {
  object_id: number;
  object_number: string | null;

  title: string;
  object_name: string | null;
  department: string | null;
  classification: string | null;

  artist_name: string | null;
  artist_role: string | null;
  artist_bio: string | null;
  artist_nationality: string | null;
  artist_begin_date: number | null;
  artist_end_date: number | null;

  culture: string | null;
  period: string | null;
  dynasty: string | null;
  reign: string | null;

  object_date: string | null;
  object_begin_date: number | null;
  object_end_date: number | null;

  medium: string | null;
  dimensions: string | null;

  geography_type: string | null;
  city: string | null;
  country: string | null;
  region: string | null;

  is_public_domain: boolean;
  is_highlight: boolean;

  tags: string[];

  met_url: string | null;
  object_wikidata_url: string | null;
  artist_wikidata_url: string | null;

  credit_line: string | null;
  rights_and_reproduction: string | null;

  category: ArtworkCategory;

  image_url: string | null;
  image_small_url: string | null;
  has_image: boolean;
}
