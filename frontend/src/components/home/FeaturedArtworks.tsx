import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import type { Artwork } from "../../types/artwork";
import ArtworkGrid from "../artwork/ArtworkGrid";

type FeaturedArtworksProps = {
  artworks: readonly Artwork[];
};

export default function FeaturedArtworks({ artworks }: FeaturedArtworksProps) {
  if (artworks.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="featured-artworks-heading" className="space-y-5">
      <div
        className="flex flex-wrap items-center
                      justify-between gap-4"
      >
        <h2
          id="featured-artworks-heading"
          className="text-2xl font-semibold sm:text-3xl"
        >
          Featured Artworks
        </h2>

        <Link
          to="/explore"
          className="inline-flex items-center gap-2
                     font-semibold text-accent transition-colors
                     hover:text-accent-hover"
        >
          View All
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <ArtworkGrid artworks={artworks} />
    </section>
  );
}
