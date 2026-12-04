import {
  ARTWORK_SORT_OPTIONS,
  isArtworkSort,
  type ArtworkSort,
} from "../../utils/artworkSearch";

type ResultsToolbarProps = {
  resultCount: number | null;
  sort: ArtworkSort;
  onSortChange: (sort: ArtworkSort) => void;
};

export default function ResultsToolbar({
  resultCount,
  sort,
  onSortChange,
}: ResultsToolbarProps) {
  return (
    <div
      className="flex flex-wrap items-center
                 justify-between gap-4"
    >
      <p aria-live="polite" className="text-sm text-muted">
        {resultCount === null
          ? "Artwork collection"
          : `${resultCount} ${resultCount === 1 ? "artwork" : "artworks"}`}
      </p>

      <label className="flex items-center gap-3 text-sm text-muted">
        Sort by
        <select
          value={sort}
          onChange={(event) => {
            const value = event.target.value;

            if (isArtworkSort(value)) {
              onSortChange(value);
            }
          }}
          className="rounded-lg border border-border
                     bg-surface px-3 py-2 text-foreground"
        >
          {ARTWORK_SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
