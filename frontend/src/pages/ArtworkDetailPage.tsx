import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";

export default function ArtworkDetailPage() {
  const { objectId } = useParams();

  return (
    <section className="space-y-6 py-12">
      <Link
        to="/explore"
        className="inline-flex items-center gap-2 text-accent
                   transition-colors hover:text-accent-hover"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back to Explore
      </Link>

      <h1 className="text-4xl font-semibold">Artwork Details</h1>

      <p className="text-muted">Artwork ID: {objectId}</p>
    </section>
  );
}
