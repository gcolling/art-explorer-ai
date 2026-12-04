import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const MAX_VISIBLE_PAGES = 5;

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const visibleCount = Math.min(MAX_VISIBLE_PAGES, totalPages);

  const firstVisiblePage = Math.max(
    1,
    Math.min(
      currentPage - Math.floor(visibleCount / 2),
      totalPages - visibleCount + 1,
    ),
  );

  const visiblePages = Array.from(
    { length: visibleCount },
    (_, index) => firstVisiblePage + index,
  );

  const arrowClassName =
    "inline-flex h-10 w-10 items-center justify-center " +
    "rounded-lg border border-border bg-surface " +
    "transition-colors hover:border-accent hover:text-accent " +
    "disabled:cursor-not-allowed disabled:opacity-40 " +
    "disabled:hover:border-border disabled:hover:text-foreground";

  return (
    <nav
      aria-label="Artwork pagination"
      className="flex flex-wrap items-center
                 justify-center gap-2 pt-6"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        className={arrowClassName}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>

      {visiblePages.map((page) => {
        const isCurrent = page === currentPage;

        return (
          <button
            key={page}
            type="button"
            aria-label={`Page ${page}`}
            aria-current={isCurrent ? "page" : undefined}
            className={`inline-flex h-10 min-w-10
                        items-center justify-center rounded-lg
                        border px-3 font-semibold
                        transition-colors ${
                          isCurrent
                            ? "border-accent bg-accent text-on-accent"
                            : "border-border bg-surface text-foreground hover:border-accent hover:text-accent"
                        }`}
            onClick={() => {
              if (!isCurrent) {
                onPageChange(page);
              }
            }}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        className={arrowClassName}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </nav>
  );
}
