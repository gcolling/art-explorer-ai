import HeroSection from "../components/home/HeroSection";
import CategorySection, {
  type CategoryPreview,
} from "../components/home/CategorySection";
import FeaturedArtworks from "../components/home/FeaturedArtworks";

import { sampleArtworks } from "../data/sampleArtworks";
import { ArtworkCategory } from "../types/artwork";

const HOME_CATEGORIES: readonly ArtworkCategory[] = [
  ArtworkCategory.Painting,
  ArtworkCategory.Sculpture,
  ArtworkCategory.Drawing,
  ArtworkCategory.Print,
  ArtworkCategory.Photography,
];

const categoryPreviews: CategoryPreview[] = HOME_CATEGORIES.flatMap(
  (category) => {
    const artwork =
      sampleArtworks.find(
        (artwork) => artwork.category === category && artwork.is_highlight,
      ) ?? sampleArtworks.find((artwork) => artwork.category === category);

    return artwork ? [{ category, artwork }] : [];
  },
);

const featuredArtworks = sampleArtworks.slice(0, 4);

export default function HomePage() {
  return (
    <div className="space-y-12 py-8 lg:space-y-16">
      <HeroSection />
      <CategorySection categories={categoryPreviews} />
      <FeaturedArtworks artworks={featuredArtworks} />
    </div>
  );
}
