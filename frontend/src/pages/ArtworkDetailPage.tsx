import { useEffect } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link, useLocation, useParams } from "react-router";

import ArtworkImage from "../components/artwork/ArtworkImage";
import ArtworkMetadata from "../components/artwork/ArtworkMetadata";
import ArtworkGrid from "../components/artwork/ArtworkGrid";

import { sampleArtworks } from "../data/sampleArtworks";
import { ARTWORK_CATEGORY_LABELS } from "../data/artworkCategories";

function parseObjectId(value: string | undefined): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) {
    return null;
  }

  const objectId = Number(value);

  return Number.isSafeInteger(objectId) ? objectId : null;
}

function getExploreSearch(state: unknown): string {
  if (
    typeof state === "object" &&
    state !== null &&
    "exploreSearch" in state &&
    typeof state.exploreSearch === "string" &&
    state.exploreSearch.startsWith("?")
  ) {
    return state.exploreSearch;
  }

  return "";
}

export default function ArtworkDetailPage() {
  const { objectId } = useParams();
  const location = useLocation();

  const parsedObjectId = parseObjectId(objectId);

  const artwork =
    parsedObjectId === null
      ? undefined
      : sampleArtworks.find((record) => record.object_id === parsedObjectId);

  const exploreSearch = getExploreSearch(location.state);

  const backToExplore = {
    pathname: "/explore",
    search: exploreSearch,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [objectId]);

  if (!artwork) {
    return (
      <section className="space-y-6 py-24 text-center">
        <p className="text-sm font-semibold text-accent">404</p>

        <h1 className="text-4xl font-semibold">Artwork not found</h1>

        <p className="text-muted">
          This artwork could not be found in the current collection.
        </p>
      </section>
    );
  }

  const artistName = artwork.artist_name?.trim() || "Unknown artist";

  const artistBio = artwork.artist_bio?.trim();

  const metUrl = `https://www.metmuseum.org/art/collection/search/${artwork.object_id}`;

  const relatedArtworks = sampleArtworks
    .filter(
      (record) =>
        record.category === artwork.category &&
        record.object_id !== artwork.object_id,
    )
    .slice(0, 4);

  return (
    <div className="space-y-12 py-10 lg:space-y-16">
      <div className="space-y-5">
        <Link
          to={backToExplore}
          className="inline-flex items-center gap-2
                   text-sm font-semibold text-accent
                   transition-colors hover:text-accent-hover"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Explore
        </Link>
        <article
          className="grid items-start gap-8
                   lg:grid-cols-[1.2fr_1fr] lg:gap-12"
        >
          <figure className="min-w-0 space-y-3">
            <ArtworkImage
              key={artwork.object_id}
              imageUrl={artwork.image_url}
              fallbackUrl={artwork.image_small_url}
              alt={artwork.title}
              className="h-[clamp(18rem,60vh,36rem)]
                       w-full rounded-xl border border-border"
              fit="contain"
              loading="eager"
            />

            <figcaption className="space-y-1 text-sm text-muted">
              <p>The Metropolitan Museum of Art</p>

              {artwork.credit_line && <p>{artwork.credit_line}</p>}
            </figcaption>
          </figure>

          <div className="min-w-0 space-y-6">
            <div className="space-y-3">
              <h1
                className="wrap-anywhere text-4xl
                         font-semibold leading-tight
                         sm:text-5xl"
              >
                {artwork.title}
              </h1>

              <div className="space-y-1">
                <p className="text-xl text-accent">{artistName}</p>

                {artistBio && <p className="text-sm text-muted">{artistBio}</p>}
              </div>
            </div>

            <ArtworkMetadata artwork={artwork} />

            <div className="border-t border-border pt-5">
              <a
                href={metUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2
                         font-semibold text-accent
                         transition-colors hover:text-accent-hover"
              >
                <ExternalLink size={18} aria-hidden="true" />
                View on The Met
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            {artwork.tags.length > 0 && (
              <section
                aria-labelledby="artwork-tags-heading"
                className="space-y-3"
              >
                <h2 id="artwork-tags-heading" className="text-lg font-semibold">
                  Themes and subjects
                </h2>

                <ul className="flex flex-wrap gap-2">
                  {artwork.tags.map((tag, index) => (
                    <li
                      key={`${tag}-${index}`}
                      className="rounded-full border
                               border-border bg-surface
                               px-3 py-1 text-sm text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <Link
              to={backToExplore}
              className="inline-flex items-center gap-2
                       rounded-lg border border-accent
                       px-5 py-3 font-semibold
                       transition-colors
                       hover:bg-surface hover:text-accent"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              Back to Explore
            </Link>
          </div>
        </article>

        {relatedArtworks.length > 0 && (
          <section
            aria-labelledby="related-artworks-heading"
            className="space-y-5"
          >
            <div
              className="flex flex-wrap items-center
                       justify-between gap-4"
            >
              <h2
                id="related-artworks-heading"
                className="text-2xl font-semibold sm:text-3xl"
              >
                More in {ARTWORK_CATEGORY_LABELS[artwork.category]}
              </h2>

              <Link
                to={`/explore?category=${artwork.category}`}
                className="font-semibold text-accent
                         transition-colors hover:text-accent-hover"
              >
                View All
              </Link>
            </div>

            <ArtworkGrid
              artworks={relatedArtworks}
              exploreSearch={exploreSearch}
            />
          </section>
        )}
      </div>
    </div>
  );
}
