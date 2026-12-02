import { Link, useSearchParams } from "react-router";

import ArtworkGrid from "../components/artwork/ArtworkGrid";
import { sampleArtworks } from "../data/sampleArtworks";
import { ARTWORK_CATEGORY_LABELS } from "../data/artworkCategories";
import { isArtworkCategory } from "../types/artwork";

export default function ExplorePage() {
  const [searchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");

  const selectedCategory = isArtworkCategory(categoryParam)
    ? categoryParam
    : null;

  const artworks = selectedCategory
    ? sampleArtworks.filter((artwork) => artwork.category === selectedCategory)
    : sampleArtworks;

  return (
    <section className="space-y-8 py-12">
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold sm:text-5xl">Explore Artworks</h1>

        <p className="max-w-2xl text-lg text-muted">
          Discover artworks, artists, and artistic movements from The
          Metropolitan Museum of Art.
        </p>
      </div>

      <section aria-label="Artwork collection" className="space-y-4">
        <div
          className="flex flex-wrap items-center
                        justify-between gap-4"
        >
          <p className="text-sm text-muted">
            {artworks.length} {artworks.length === 1 ? "artwork" : "artworks"}
            {selectedCategory && (
              <span>
                {" · "}
                {ARTWORK_CATEGORY_LABELS[selectedCategory]}
              </span>
            )}
          </p>

          {selectedCategory && (
            <Link
              to="/explore"
              className="text-sm font-semibold text-accent
                         transition-colors hover:text-accent-hover"
            >
              Clear category
            </Link>
          )}
        </div>

        {artworks.length > 0 ? (
          <ArtworkGrid artworks={artworks} />
        ) : (
          <div
            className="rounded-xl border border-border
                          bg-surface px-6 py-12 text-center"
          >
            <h2 className="text-xl font-semibold">No artworks found</h2>

            <p className="mt-2 text-muted">
              There are currently no artworks in this category.
            </p>
          </div>
        )}
      </section>
    </section>
  );
}
