import {
  Calendar,
  Palette,
  Layers,
  Ruler,
  Globe,
  Landmark,
  MapPin,
  Tag,
} from "lucide-react";

import type { Artwork } from "../../types/artwork";
import { ARTWORK_CATEGORY_LABELS } from "../../data/artworkCategories";

type ArtworkMetadataProps = {
  artwork: Artwork;
};

export default function ArtworkMetadata({ artwork }: ArtworkMetadataProps) {
  const geography = [artwork.city, artwork.region, artwork.country]
    .map((value) => value?.trim())
    .filter(Boolean)
    .join(", ");

  const rows = [
    {
      label: "Date",
      value: artwork.object_date,
      Icon: Calendar,
    },
    {
      label: "Medium",
      value: artwork.medium,
      Icon: Palette,
    },
    {
      label: "Category",
      value: ARTWORK_CATEGORY_LABELS[artwork.category],
      Icon: Layers,
    },
    {
      label: "Dimensions",
      value: artwork.dimensions,
      Icon: Ruler,
    },
    {
      label: "Culture",
      value: artwork.culture,
      Icon: Globe,
    },
    {
      label: "Period",
      value: artwork.period,
      Icon: Calendar,
    },
    {
      label: "Geography",
      value: geography,
      Icon: MapPin,
    },
    {
      label: "Department",
      value: artwork.department,
      Icon: Landmark,
    },
    {
      label: "Object number",
      value: artwork.object_number,
      Icon: Tag,
    },
  ];

  return (
    <dl className="space-y-4">
      {rows.map(({ label, value, Icon }) => {
        const text = value?.trim();

        if (!text) {
          return null;
        }

        return (
          <div key={label} className="flex items-start gap-3">
            <Icon
              size={20}
              className="mt-1 shrink-0 text-accent"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <dt className="text-sm text-muted">{label}</dt>

              <dd className="wrap-anywhere text-foreground">{text}</dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
