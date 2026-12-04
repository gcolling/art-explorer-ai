type ResultsToolbarProps = {
  resultCount: number;
};

export default function ResultsToolbar({ resultCount }: ResultsToolbarProps) {
  return (
    <div
      className="flex flex-wrap items-center
                 justify-between gap-4"
    >
      <p aria-live="polite" className="text-sm text-muted">
        {resultCount} {resultCount === 1 ? "artwork" : "artworks"}
      </p>

      <label className="flex items-center gap-3 text-sm text-muted">
        Sort by
        <select
          defaultValue="default"
          disabled
          className="rounded-lg border border-border
                     bg-surface px-3 py-2 text-foreground
                     disabled:cursor-not-allowed
                     disabled:opacity-60"
        >
          <option value="default">Collection order</option>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
          <option value="date-asc">Oldest first</option>
          <option value="date-desc">Newest first</option>
        </select>
      </label>
    </div>
  );
}
