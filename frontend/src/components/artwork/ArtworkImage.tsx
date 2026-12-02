import { useState } from "react";
import { ImageOff } from "lucide-react";

type ArtworkImageProps = {
  imageUrl: string | null;
  fallbackUrl: string | null;
  alt: string;
  className: string;
  fit?: "cover" | "contain";
  loading?: "lazy" | "eager";
};

export default function ArtworkImage({
  imageUrl,
  fallbackUrl,
  alt,
  className,
  fit = "cover",
  loading = "lazy",
}: ArtworkImageProps) {
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const source = [imageUrl, fallbackUrl].find(
    (url) => url && !failedUrls.includes(url),
  );

  const fitClass = fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={`relative overflow-hidden bg-background ${className}`}>
      {source ? (
        <img
          key={source}
          src={source}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`absolute inset-0 h-full w-full ${fitClass}`}
          onError={() =>
            setFailedUrls((previous) =>
              previous.includes(source) ? previous : [...previous, source],
            )
          }
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center
                     justify-center gap-2 text-muted"
        >
          <ImageOff size={28} aria-hidden="true" />

          <span className="text-sm">Image unavailable</span>
        </div>
      )}
    </div>
  );
}
