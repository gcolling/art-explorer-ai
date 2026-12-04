import { AlertCircle, LoaderCircle, RefreshCw } from "lucide-react";

type ApiLoadingProps = {
  message?: string;
};

export function ApiLoading({
  message = "Loading artworks...",
}: ApiLoadingProps) {
  return (
    <div
      role="status"
      className="flex min-h-40 flex-col items-center
                 justify-center gap-3 text-muted"
    >
      <LoaderCircle
        size={28}
        className="text-accent motion-safe:animate-spin"
        aria-hidden="true"
      />

      <p>{message}</p>
    </div>
  );
}

type ApiFailureProps = {
  message?: string;
  onRetry: () => void;
};

export function ApiFailure({
  message = "Unable to load artworks. Please try again.",
  onRetry,
}: ApiFailureProps) {
  return (
    <div
      className="flex flex-col items-center gap-4
                 rounded-xl border border-border
                 bg-surface px-6 py-10 text-center"
    >
      <AlertCircle size={30} className="text-accent" aria-hidden="true" />

      <p role="alert" className="text-muted">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2
                   rounded-lg border border-accent
                   px-4 py-2 font-semibold text-accent
                   transition-colors hover:bg-background
                   hover:text-accent-hover"
      >
        <RefreshCw size={16} aria-hidden="true" />
        Try again
      </button>
    </div>
  );
}
