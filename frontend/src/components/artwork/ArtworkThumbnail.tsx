import { useState } from "react";
import { ImageOff } from "lucide-react";

type ArtworkThumbnailProps = {
  imageUrl: string | null;
  fallbackUrl: string | null;
};

export default function ArtworkThumbnail({
  imageUrl,
  fallbackUrl,
}: ArtworkThumbnailProps) {
  const [failedUrls, setFailedUrls] = useState<string[]>([]);

  const source = [imageUrl, fallbackUrl].find(
    (url) => url && !failedUrls.includes(url),
  );

  return (
    <div className="aspect-[2.2/1] overflow-hidden bg-background">
      {source ? (
        <img
          key={source}
          src={source}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => setFailedUrls((previous) => [...previous, source])}
        />
      ) : (
        <div
          className="flex h-full flex-col items-center
                     justify-center gap-2 text-muted"
        >
          <ImageOff size={28} aria-hidden="true" />

          <span className="text-sm">Image unavailable</span>
        </div>
      )}
    </div>
  );
}
