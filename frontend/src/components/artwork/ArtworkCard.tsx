import { Link } from "react-router";

import type { Artwork } from "../../types/artwork";
import ArtworkThumbnail from "./ArtworkThumbnail";

type ArtworkCardProps = {
  artwork: Artwork;
  exploreSearch?: string;
};

export default function ArtworkCard({
  artwork,
  exploreSearch = "",
}: ArtworkCardProps) {
  const artistName = artwork.artist_name?.trim() || "Unknown artist";

  const metadata = [
    artistName,
    artwork.object_date?.trim(),
    artwork.medium?.trim(),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      to={`/artworks/${artwork.object_id}`}
      state={{ exploreSearch }}
      className="group flex h-full flex-col overflow-hidden
                 rounded-xl border border-border bg-surface
                 transition-colors hover:border-accent"
    >
      <ArtworkThumbnail
        imageUrl={artwork.image_small_url}
        fallbackUrl={artwork.image_url}
      />

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3
          className="line-clamp-2 text-lg font-semibold
                     leading-snug text-foreground
                     transition-colors group-hover:text-accent
                     [overflow-wrap:anywhere]"
        >
          {artwork.title}
        </h3>

        <p
          className="mt-auto line-clamp-2 text-sm text-muted
                     [overflow-wrap:anywhere]"
        >
          {metadata}
        </p>
      </div>
    </Link>
  );
}
