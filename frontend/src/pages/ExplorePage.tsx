import { useSearchParams } from "react-router";

import ArtworkGrid from "../components/artwork/ArtworkGrid";
import SearchBar from "../components/explore/SearchBar";
import CategoryFilters from "../components/explore/CategoryFilters";
import ResultsToolbar from "../components/explore/ResultsToolbar";

import { sampleArtworks } from "../data/sampleArtworks";
import { isArtworkCategory, type ArtworkCategory } from "../types/artwork";

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");

  const selectedCategory = isArtworkCategory(categoryParam)
    ? categoryParam
    : null;

  const artworks = selectedCategory
    ? sampleArtworks.filter((artwork) => artwork.category === selectedCategory)
    : sampleArtworks;

  function handleCategoryChange(category: ArtworkCategory | null) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      if (category === null) {
        next.delete("category");
      } else {
        next.set("category", category);
      }

      next.delete("page");

      return next;
    });
  }

  return (
    <section className="space-y-8 py-12">
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold sm:text-5xl">Explore Artworks</h1>

        <p className="max-w-2xl text-lg text-muted">
          Discover artworks, artists, and artistic movements from The
          Metropolitan Museum of Art.
        </p>
      </div>

      <div className="space-y-4">
        <SearchBar />

        <CategoryFilters
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      </div>

      <section aria-label="Artwork collection" className="space-y-4">
        <ResultsToolbar resultCount={artworks.length} />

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

            <button
              type="button"
              onClick={() => handleCategoryChange(null)}
              className="mt-5 font-semibold text-accent
                         transition-colors hover:text-accent-hover"
            >
              Clear category
            </button>
          </div>
        )}
      </section>
    </section>
  );
}
