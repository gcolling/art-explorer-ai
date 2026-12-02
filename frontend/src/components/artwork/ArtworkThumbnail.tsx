import ArtworkImage from "./ArtworkImage";

type ArtworkThumbnailProps = {
  imageUrl: string | null;
  fallbackUrl: string | null;
};

export default function ArtworkThumbnail({
  imageUrl,
  fallbackUrl,
}: ArtworkThumbnailProps) {
  return (
    <ArtworkImage
      imageUrl={imageUrl}
      fallbackUrl={fallbackUrl}
      alt=""
      className="aspect-[2.2/1]"
    />
  );
}
