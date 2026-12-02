import type { Artwork, ArtworkCategory } from "../../types/artwork";

import CategoryCard from "./CategoryCard";

export type CategoryPreview = {
  category: ArtworkCategory;
  artwork: Artwork;
};

type CategorySectionProps = {
  categories: readonly CategoryPreview[];
};

export default function CategorySection({ categories }: CategorySectionProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="category-heading" className="space-y-5">
      <h2 id="category-heading" className="text-2xl font-semibold sm:text-3xl">
        Explore by Category
      </h2>

      <ul
        className="grid grid-cols-2 gap-4
                   sm:grid-cols-3 lg:grid-cols-5"
      >
        {categories.map(({ category, artwork }) => (
          <li key={category} className="min-w-0">
            <CategoryCard category={category} artwork={artwork} />
          </li>
        ))}
      </ul>
    </section>
  );
}
