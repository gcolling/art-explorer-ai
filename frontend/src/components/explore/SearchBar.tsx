import { useState } from "react";
import { Search, X } from "lucide-react";

import { MAX_SEARCH_QUERY_LENGTH } from "../../utils/artworkSearch";

type SearchBarProps = {
  query: string;
  onSearch: (query: string) => void;
};

export default function SearchBar({ query, onSearch }: SearchBarProps) {
  const [draft, setDraft] = useState(query);

  return (
    <form
      role="search"
      className="flex flex-wrap gap-3 sm:flex-nowrap"
      onSubmit={(event) => {
        event.preventDefault();

        const normalizedQuery = draft.trim();

        setDraft(normalizedQuery);
        onSearch(normalizedQuery);
      }}
    >
      <div
        className="flex min-w-0 flex-1 items-center gap-3
                   rounded-xl border border-border
                   bg-surface px-5 py-4 transition-colors
                   focus-within:border-accent"
      >
        <Search size={22} className="shrink-0 text-muted" aria-hidden="true" />

        <input
          type="search"
          aria-label="Search artworks"
          placeholder="Search artworks, artists, or themes..."
          maxLength={MAX_SEARCH_QUERY_LENGTH}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="min-w-0 w-full bg-transparent
                     text-base text-foreground
                     placeholder:text-muted
                     focus-visible:outline-none"
        />

        {(draft || query) && (
          <button
            type="button"
            aria-label="Clear search"
            className="shrink-0 text-muted transition-colors
                       hover:text-foreground"
            onClick={() => {
              setDraft("");
              onSearch("");
            }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      <button
        type="submit"
        className="rounded-xl bg-accent px-6 py-3
                   font-semibold text-on-accent
                   transition-colors hover:bg-accent-hover"
      >
        Search
      </button>
    </form>
  );
}
