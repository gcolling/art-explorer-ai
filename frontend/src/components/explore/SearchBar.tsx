import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div
      className="flex items-center gap-3 rounded-xl
                 border border-border bg-surface px-5 py-4
                 transition-colors focus-within:border-accent"
    >
      <Search size={22} className="shrink-0 text-muted" aria-hidden="true" />

      <input
        type="search"
        aria-label="Search artworks"
        placeholder="Search artworks, artists, or themes..."
        disabled
        className="min-w-0 w-full bg-transparent text-base
                   text-foreground placeholder:text-muted
                   focus-visible:outline-none
                   disabled:cursor-not-allowed"
      />
    </div>
  );
}
