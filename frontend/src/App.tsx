import { ArrowRight, Sparkles } from "lucide-react";

function App() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 px-6 py-16">
      <section className="space-y-4">
        <h1 className="text-5xl">Art Explorer</h1>

        <p className="text-lg text-muted">
          Discover art with a deeper perspective.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Typography</h2>

        <div className="space-y-2">
          <h3 className="text-3xl">Artwork heading</h3>
          <p className="text-base">This is the default body typography.</p>
          <p className="text-sm text-muted">Artist · Date · Medium</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Actions</h2>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg
                       bg-accent px-5 py-3 font-semibold text-on-accent
                       transition-colors hover:bg-accent-hover"
          >
            Explore Artworks
            <ArrowRight size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg
                       border border-accent px-5 py-3 font-semibold
                       transition-colors hover:bg-surface"
          >
            <Sparkles size={20} className="text-accent" aria-hidden="true" />
            Try AI Guide
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl">Surface</h2>

        <article
          className="max-w-md space-y-2 rounded-xl border
                            border-border bg-surface p-5"
        >
          <h3 className="text-xl">Artwork title</h3>

          <p className="text-sm text-muted">Artist · Date · Medium</p>

          <p>
            An example of the surface, border, and typography styles used
            throughout Art Explorer.
          </p>
        </article>
      </section>
    </main>
  );
}

export default App;
