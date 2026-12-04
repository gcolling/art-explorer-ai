import HeroSection from "../components/home/HeroSection";
import CategorySection from "../components/home/CategorySection";
import FeaturedArtworks from "../components/home/FeaturedArtworks";

import { ApiLoading, ApiFailure } from "../components/common/ApiStatus";

import {
  CATEGORY_PREVIEWS_PATH,
  FEATURED_ARTWORKS_PATH,
} from "../api/artworks";

import type { CategoryPreview } from "../types/artworkApi";

import { useApiResource } from "../hooks/useApiResource";

import { ArtworkCategory, type Artwork } from "../types/artwork";

const HOME_CATEGORIES: readonly ArtworkCategory[] = [
  ArtworkCategory.Painting,
  ArtworkCategory.Sculpture,
  ArtworkCategory.Drawing,
  ArtworkCategory.Print,
  ArtworkCategory.Photography,
];

export default function HomePage() {
  const categories = useApiResource<CategoryPreview[]>(CATEGORY_PREVIEWS_PATH);

  const featured = useApiResource<Artwork[]>(FEATURED_ARTWORKS_PATH);

  const availablePreviews =
    categories.state.status === "success" ? categories.state.data : [];

  const categoryPreviews = HOME_CATEGORIES.flatMap((category) => {
    const preview = availablePreviews.find(
      (item) => item.category === category,
    );

    return preview ? [preview] : [];
  });

  return (
    <div className="space-y-12 py-8 lg:space-y-16">
      <HeroSection />

      {categories.state.status === "loading" && (
        <ApiLoading message="Loading categories..." />
      )}

      {categories.state.status === "error" && (
        <ApiFailure
          message="Unable to load artwork categories."
          onRetry={categories.retry}
        />
      )}

      {categories.state.status === "success" && (
        <CategorySection categories={categoryPreviews} />
      )}

      {featured.state.status === "loading" && (
        <ApiLoading message="Loading featured artworks..." />
      )}

      {featured.state.status === "error" && (
        <ApiFailure
          message="Unable to load featured artworks."
          onRetry={featured.retry}
        />
      )}

      {featured.state.status === "success" && (
        <FeaturedArtworks artworks={featured.state.data} />
      )}
    </div>
  );
}
