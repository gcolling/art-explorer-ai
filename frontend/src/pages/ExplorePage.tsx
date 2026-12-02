import ArtworkGrid from "../components/artwork/ArtworkGrid";
import { sampleArtworks } from "../data/sampleArtworks";

export default function ExplorePage() {
  return (
    <section className="space-y-8 py-12">
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold sm:text-5xl">Explore Artworks</h1>

        <p className="max-w-2xl text-lg text-muted">
          Discover artworks, artists, and artistic movements from The
          Metropolitan Museum of Art.
        </p>
      </div>

      <section aria-label="Artwork collection" className="space-y-4">
        <p className="text-sm text-muted">{sampleArtworks.length} artworks</p>

        <ArtworkGrid artworks={sampleArtworks} />
      </section>
    </section>
  );
}
