import json
import random
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit


ROOT_DIR = Path(__file__).resolve().parents[1]

INPUT_PATH = (
    ROOT_DIR / "backend" / "data" / "processed" / "artworks_with_images.jsonl"
)

OUTPUT_PATH = (
    ROOT_DIR / "frontend" / "src" / "data" / "artworks.sample.json"
)

RANDOM_SEED = 42

CATEGORY_QUOTAS = {
    "painting": 4,
    "sculpture": 4,
    "drawing": 4,
    "print": 4,
    "photography": 4,
    "textiles": 1,
    "architectural_art": 1,
    "manuscripts_books": 1,
    "design_commercial_art": 1,
}


def select_artworks(
    candidates: dict[str, list[dict]],
) -> list[dict]:
    rng = random.Random(RANDOM_SEED)
    selected = []

    for category, quota in CATEGORY_QUOTAS.items():
        available = candidates.get(category, [])

        if len(available) < quota:
            raise ValueError(
                f"Category '{category}' requires {quota} "
                f"artworks, but only {len(available)} are available."
            )

        pool = sorted(
            available,
            key=lambda artwork: artwork["object_id"],
        )

        rng.shuffle(pool)

        pool.sort(
            key=lambda artwork: artwork.get("is_highlight") is not True
        )

        selected.extend(pool[:quota])

    rng.shuffle(selected)

    return selected


def is_valid_image_url(value: object) -> bool:
    if not isinstance(value, str) or not value:
        return False

    try:
        url = urlsplit(value)

        return (
            url.scheme == "https"
            and url.hostname == "images.metmuseum.org"
            and url.username is None
            and url.password is None
            and url.port in (None, 443)
            and bool(url.path)
        )
    except ValueError:
        return False


def is_eligible(artwork: dict) -> bool:
    object_id = artwork.get("object_id")
    title = artwork.get("title")

    return (
        type(object_id) is int
        and object_id > 0
        and isinstance(title, str)
        and bool(title.strip())
        and artwork.get("is_public_domain") is True
        and artwork.get("has_image") is True
        and artwork.get("category") in CATEGORY_QUOTAS
        and is_valid_image_url(artwork.get("image_url"))
        and is_valid_image_url(artwork.get("image_small_url"))
    )


def load_candidates() -> dict[str, list[dict]]:
    candidates = defaultdict(list)
    seen_ids = set()

    with INPUT_PATH.open("r", encoding="utf-8") as file:
        for line in file:
            if not line.strip():
                continue

            artwork = json.loads(line)

            if not is_eligible(artwork):
                continue

            object_id = artwork["object_id"]

            if object_id in seen_ids:
                continue

            seen_ids.add(object_id)
            candidates[artwork["category"]].append(artwork)

    return dict(candidates)


def main() -> None:
    if not INPUT_PATH.is_file():
        raise FileNotFoundError(
            f"Enriched artwork dataset not found: {INPUT_PATH}"
        )

    candidates = load_candidates()
    artworks = select_artworks(candidates)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    with OUTPUT_PATH.open("w", encoding="utf-8") as file:
        json.dump(
            artworks,
            file,
            ensure_ascii=False,
            indent=2,
        )
        file.write("\n")

    print("Artwork fixture created successfully.")
    print(f"Output: {OUTPUT_PATH}")
    print(f"Total artworks: {len(artworks)}")
    print()

    for category, quota in CATEGORY_QUOTAS.items():
        print(f"  {category}: {quota}")


if __name__ == "__main__":
    main()