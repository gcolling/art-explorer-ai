import { useEffect } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link, useLocation, useParams } from "react-router";

import ArtworkImage from "../components/artwork/ArtworkImage";
import ArtworkMetadata from "../components/artwork/ArtworkMetadata";
import ArtworkGrid from "../components/artwork/ArtworkGrid";

import { ApiLoading, ApiFailure } from "../components/common/ApiStatus";

import { ApiError } from "../api/client";

import { getArtworkPath, getRelatedArtworksPath } from "../api/artworks";

import { useApiResource } from "../hooks/useApiResource";

import type { Artwork } from "../types/artwork";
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

type ExploreContextProps = {
  exploreSearch: string;
};

function ArtworkNotFound({ exploreSearch }: ExploreContextProps) {
  return (
    <section className="space-y-6 py-24 text-center">
      <p className="text-sm font-semibold text-accent">404</p>

      <h1 className="text-4xl font-semibold">Artwork not found</h1>

      <p className="text-muted">
        This artwork could not be found in the current collection.
      </p>

      <Link
        to={{
          pathname: "/explore",
          search: exploreSearch,
        }}
        className="inline-flex items-center gap-2
                   rounded-lg bg-accent px-5 py-3
                   font-semibold text-on-accent
                   transition-colors hover:bg-accent-hover"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back to Explore
      </Link>
    </section>
  );
}

function BackToExplore({ exploreSearch }: ExploreContextProps) {
  return (
    <Link
      to={{
        pathname: "/explore",
        search: exploreSearch,
      }}
      className="inline-flex items-center gap-2
                 text-sm font-semibold text-accent
                 transition-colors hover:text-accent-hover"
    >
      <ArrowLeft size={18} aria-hidden="true" />
      Back to Explore
    </Link>
  );
}

type ArtworkDetailsProps = {
  artwork: Artwork;
};

function ArtworkDetails({ artwork }: ArtworkDetailsProps) {
  const artistName = artwork.artist_name?.trim() || "Unknown artist";

  const artistBio = artwork.artist_bio?.trim();

  const metUrl = `https://www.metmuseum.org/art/collection/search/${artwork.object_id}`;

  return (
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
                       transition-colors
                       hover:text-accent-hover"
          >
            <ExternalLink size={18} aria-hidden="true" />
            View on The Met
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {artwork.tags.length > 0 && (
          <section aria-labelledby="artwork-tags-heading" className="space-y-3">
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
      </div>
    </article>
  );
}

type RelatedArtworksProps = {
  artwork: Artwork;
  exploreSearch: string;
};

function RelatedArtworks({ artwork, exploreSearch }: RelatedArtworksProps) {
  const { state, retry } = useApiResource<Artwork[]>(
    getRelatedArtworksPath(artwork.object_id),
  );

  if (state.status === "loading") {
    return <ApiLoading message="Loading related artworks..." />;
  }

  if (state.status === "error") {
    return (
      <ApiFailure message="Unable to load related artworks." onRetry={retry} />
    );
  }

  if (state.data.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="related-artworks-heading" className="space-y-5">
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
                     transition-colors
                     hover:text-accent-hover"
        >
          View All
        </Link>
      </div>

      <ArtworkGrid artworks={state.data} exploreSearch={exploreSearch} />
    </section>
  );
}

type ArtworkDetailContentProps = {
  objectId: number;
  exploreSearch: string;
};

function ArtworkDetailContent({
  objectId,
  exploreSearch,
}: ArtworkDetailContentProps) {
  const { state, retry } = useApiResource<Artwork>(getArtworkPath(objectId));

  if (
    state.status === "error" &&
    state.error instanceof ApiError &&
    state.error.status === 404
  ) {
    return <ArtworkNotFound exploreSearch={exploreSearch} />;
  }

  return (
    <div className="space-y-12 py-10 lg:space-y-16">
      <div className="space-y-5">
        <BackToExplore exploreSearch={exploreSearch} />

        {state.status === "loading" && (
          <ApiLoading message="Loading artwork..." />
        )}

        {state.status === "error" && (
          <ApiFailure message="Unable to load this artwork." onRetry={retry} />
        )}

        {state.status === "success" && <ArtworkDetails artwork={state.data} />}
      </div>

      {state.status === "success" && (
        <RelatedArtworks artwork={state.data} exploreSearch={exploreSearch} />
      )}
    </div>
  );
}

export default function ArtworkDetailPage() {
  const { objectId } = useParams();
  const location = useLocation();

  const parsedObjectId = parseObjectId(objectId);

  const exploreSearch = getExploreSearch(location.state);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [objectId]);

  if (parsedObjectId === null) {
    return <ArtworkNotFound exploreSearch={exploreSearch} />;
  }

  return (
    <ArtworkDetailContent
      objectId={parsedObjectId}
      exploreSearch={exploreSearch}
    />
  );
}
