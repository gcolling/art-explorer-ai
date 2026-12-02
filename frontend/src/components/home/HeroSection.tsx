import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function HeroSection() {
  return (
    <section
      className="relative py-6 lg:flex lg:min-h-[420px]
                 lg:items-center lg:py-10"
    >
      <div
        className="relative z-20 flex flex-col items-start
                   gap-6 lg:w-[54%]"
      >
        <h1
          className="max-w-xl text-4xl font-semibold
                     leading-tight sm:text-5xl xl:text-6xl"
        >
          Discover Art with a Deeper Perspective
        </h1>

        <p className="max-w-lg text-lg leading-relaxed text-muted">
          Explore remarkable artworks from The Metropolitan Museum of Art and
          discover the stories, cultures, and artistic movements behind them.
        </p>

        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-lg
                     bg-accent px-6 py-3 font-semibold
                     text-on-accent transition-colors
                     hover:bg-accent-hover"
        >
          Explore Artworks
          <ArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden select-none
                   lg:absolute lg:block lg:-top-24 lg:-bottom-10
                   lg:right-4 lg:z-10 lg:w-[55%]
                   xl:-right-16 2xl:-right-24
                   bg-cover bg-top bg-no-repeat"
        style={{
          backgroundImage: `url("${import.meta.env.BASE_URL}madame-x.png")`,
          maskImage: `
            linear-gradient(
              to bottom,
              transparent 0%,
              black 4%,
              black 60%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent 0%,
              black 15%,
              black 85%,
              transparent 100%
            )
          `,
          maskComposite: "intersect",
        }}
      />
    </section>
  );
}
