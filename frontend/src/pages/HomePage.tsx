import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="space-y-6 py-12">
      <h1 className="text-4xl font-semibold sm:text-5xl">
        Discover Art with a Deeper Perspective
      </h1>

      <p className="max-w-xl text-lg text-muted">
        Explore remarkable artworks from The Metropolitan Museum of Art and
        discover AI-powered insights into their stories, context, and
        connections.
      </p>

      <Link
        to="/explore"
        className="inline-flex items-center gap-2 rounded-lg
                   bg-accent px-5 py-3 font-semibold text-on-accent
                   transition-colors hover:bg-accent-hover"
      >
        Explore Artworks
        <ArrowRight size={20} aria-hidden="true" />
      </Link>
    </section>
  );
}
