import { Link } from "react-router";

import type { Artwork, ArtworkCategory } from "../../types/artwork";

import { ARTWORK_CATEGORY_LABELS } from "../../data/artworkCategories";
import ArtworkImage from "../artwork/ArtworkImage";

type CategoryCardProps = {
  category: ArtworkCategory;
  artwork: Artwork;
};

export default function CategoryCard({ category, artwork }: CategoryCardProps) {
  return (
    <Link
      to={`/explore?category=${category}`}
      className="group block overflow-hidden rounded-xl
                 border border-border bg-surface
                 transition-colors hover:border-accent"
    >
      <ArtworkImage
        imageUrl={artwork.image_small_url}
        fallbackUrl={artwork.image_url}
        alt=""
        className="aspect-[4/3] sm:aspect-[4/5]"
      />

      <div className="px-3 py-4 text-center">
        <h3
          className="font-sans text-base font-semibold
                     transition-colors group-hover:text-accent"
        >
          {ARTWORK_CATEGORY_LABELS[category]}
        </h3>
      </div>
    </Link>
  );
}
