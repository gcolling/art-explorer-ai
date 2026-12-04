import { useLocation, useSearchParams } from "react-router";

import ArtworkGrid from "../components/artwork/ArtworkGrid";
import SearchBar from "../components/explore/SearchBar";
import CategoryFilters from "../components/explore/CategoryFilters";
import ResultsToolbar from "../components/explore/ResultsToolbar";
import Pagination from "../components/explore/Pagination";

import { ApiLoading, ApiFailure } from "../components/common/ApiStatus";

import { getArtworkSearchPath } from "../api/artworks";

import { type ArtworkPage } from "../types/artworkApi";

import { useApiResource } from "../hooks/useApiResource";

import { isArtworkCategory, type ArtworkCategory } from "../types/artwork";

import {
  isArtworkSort,
  normalizeSearchQuery,
  parsePage,
  type ArtworkSort,
} from "../utils/artworkSearch";

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();

  const query = normalizeSearchQuery(searchParams.get("q") ?? "");

  const categoryParam = searchParams.get("category");

  const selectedCategory = isArtworkCategory(categoryParam)
    ? categoryParam
    : null;

  const sortParam = searchParams.get("sort");

  const selectedSort = isArtworkSort(sortParam) ? sortParam : "default";

  const requestedPage = parsePage(searchParams.get("page"));

  const requestPath = getArtworkSearchPath({
    query,
    category: selectedCategory,
    sort: selectedSort,
    page: requestedPage,
  });

  const { state, retry } = useApiResource<ArtworkPage>(requestPath);

  const hasActiveFilters = query !== "" || selectedCategory !== null;

  function updateSearchParams(updates: Record<string, string | null>) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);

      for (const [key, value] of Object.entries(updates)) {
        if (value === null) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      }

      return next;
    });
  }

  function handleSearch(value: string) {
    const nextQuery = normalizeSearchQuery(value);

    updateSearchParams({
      q: nextQuery || null,
      page: null,
    });
  }

  function handleCategoryChange(category: ArtworkCategory | null) {
    updateSearchParams({
      category,
      page: null,
    });
  }

  function handleSortChange(sort: ArtworkSort) {
    updateSearchParams({
      sort: sort === "default" ? null : sort,
      page: null,
    });
  }

  function handlePageChange(page: number) {
    updateSearchParams({
      page: page === 1 ? null : String(page),
    });
  }

  function handleClearFilters() {
    updateSearchParams({
      q: null,
      category: null,
      page: null,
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
        <SearchBar key={query} query={query} onSearch={handleSearch} />

        <CategoryFilters
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-sm font-semibold text-accent
                       transition-colors hover:text-accent-hover"
          >
            Clear filters
          </button>
        )}
      </div>

      <section
        aria-label="Artwork collection"
        aria-busy={state.status === "loading"}
        className="space-y-4"
      >
        <ResultsToolbar
          resultCount={state.status === "success" ? state.data.total : null}
          sort={selectedSort}
          onSortChange={handleSortChange}
        />

        {state.status === "loading" && <ApiLoading />}

        {state.status === "error" && <ApiFailure onRetry={retry} />}

        {state.status === "success" &&
          (state.data.items.length > 0 ? (
            <>
              <ArtworkGrid artworks={state.data.items} exploreSearch={search} />

              <Pagination
                currentPage={state.data.page}
                totalPages={state.data.total_pages}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <div
              className="rounded-xl border border-border
                         bg-surface px-6 py-12 text-center"
            >
              <h2 className="text-xl font-semibold">No artworks found</h2>

              <p className="mt-2 text-muted">
                Try a different search term or category.
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-5 font-semibold text-accent
                             transition-colors
                             hover:text-accent-hover"
                >
                  Clear filters
                </button>
              )}
            </div>
          ))}
      </section>
    </section>
  );
}
