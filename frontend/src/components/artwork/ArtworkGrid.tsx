import type { Artwork } from "../../types/artwork";
import ArtworkCard from "./ArtworkCard";

type ArtworkGridProps = {
  artworks: readonly Artwork[];
  exploreSearch?: string;
};

export default function ArtworkGrid({
  artworks,
  exploreSearch = "",
}: ArtworkGridProps) {
  return (
    <ul
      className="grid grid-cols-1 gap-5
                 sm:grid-cols-2
                 lg:grid-cols-3
                 xl:grid-cols-4"
    >
      {artworks.map((artwork) => (
        <li key={artwork.object_id} className="min-w-0">
          <ArtworkCard artwork={artwork} exploreSearch={exploreSearch} />
        </li>
      ))}
    </ul>
  );
}
