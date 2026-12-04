import { ArtworkCategory } from "../../types/artwork";
import { ARTWORK_CATEGORY_LABELS } from "../../data/artworkCategories";

type CategoryFiltersProps = {
  selectedCategory: ArtworkCategory | null;
  onCategoryChange: (category: ArtworkCategory | null) => void;
};

const categories = Object.values(ArtworkCategory);

function getFilterClassName(isSelected: boolean): string {
  return `rounded-full border px-3 py-2 text-sm
          font-semibold transition-colors ${
            isSelected
              ? "border-accent bg-accent text-on-accent"
              : "border-border bg-surface text-foreground hover:border-accent hover:text-accent"
          }`;
}

export default function CategoryFilters({
  selectedCategory,
  onCategoryChange,
}: CategoryFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter artworks by category"
      className="flex flex-wrap gap-2"
    >
      <button
        type="button"
        aria-pressed={selectedCategory === null}
        className={getFilterClassName(selectedCategory === null)}
        onClick={() => onCategoryChange(null)}
      >
        All Categories
      </button>

      {categories.map((category) => {
        const isSelected = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isSelected}
            className={getFilterClassName(isSelected)}
            onClick={() => onCategoryChange(category)}
          >
            {ARTWORK_CATEGORY_LABELS[category]}
          </button>
        );
      })}
    </div>
  );
}
