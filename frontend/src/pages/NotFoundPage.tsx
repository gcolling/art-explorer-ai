import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="space-y-6 py-24 text-center">
      <p className="text-sm font-semibold text-accent">404</p>

      <h1 className="text-4xl font-semibold">Page not found</h1>

      <p className="text-muted">The page you are looking for does not exist.</p>

      <Link
        to="/"
        className="inline-flex rounded-lg bg-accent px-5
                   py-3 font-semibold text-on-accent
                   transition-colors hover:bg-accent-hover"
      >
        Return Home
      </Link>
    </section>
  );
}
