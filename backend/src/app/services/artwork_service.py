import re
import unicodedata

from app.models.artwork import (
    Artwork,
    ArtworkCategory,
    ArtworkPage,
    ArtworkSort,
    CategoryPreview,
)
from app.repositories.artwork_repository import (
    ArtworkRepository,
)


def normalize_text(value: str) -> str:
    decomposed = unicodedata.normalize("NFD", value)

    return "".join(
        character
        for character in decomposed
        if not unicodedata.category(character).startswith("M")
    ).lower()


def get_searchable_text(artwork: Artwork) -> str:
    values = [
        artwork.title,
        artwork.artist_name,
        artwork.object_name,
        artwork.object_date,
        artwork.medium,
        artwork.culture,
        artwork.period,
        artwork.dynasty,
        artwork.country,
        artwork.department,
        *artwork.tags,
    ]

    return normalize_text(
        " ".join(value for value in values if value)
    )


def natural_title_key(title: str) -> tuple[str | int, ...]:
    parts = re.split(r"(\d+)", normalize_text(title))

    return tuple(
        int(part) if part.isdecimal() else part
        for part in parts
    )


def sort_artworks(
    artworks: list[Artwork],
    sort: ArtworkSort,
) -> list[Artwork]:
    if sort == ArtworkSort.TITLE_ASC:
        return sorted(
            artworks,
            key=lambda artwork: natural_title_key(artwork.title),
        )

    if sort == ArtworkSort.TITLE_DESC:
        return sorted(
            artworks,
            key=lambda artwork: natural_title_key(artwork.title),
            reverse=True,
        )

    if sort in (ArtworkSort.DATE_ASC, ArtworkSort.DATE_DESC):
        direction = (
            1 if sort == ArtworkSort.DATE_ASC else -1
        )

        return sorted(
            artworks,
            key=lambda artwork: (
                artwork.object_begin_date is None,
                (artwork.object_begin_date or 0) * direction,
            ),
        )

    return artworks


class ArtworkService:
    def __init__(self, repository: ArtworkRepository) -> None:
        self._repository = repository

    def get_artwork(self, object_id: int) -> Artwork | None:
        return self._repository.get_by_id(object_id)

    def search(
        self,
        *,
        query: str,
        category: ArtworkCategory | None,
        sort: ArtworkSort,
        page: int,
        page_size: int,
    ) -> ArtworkPage:
        terms = normalize_text(query).split()

        filtered_artworks: list[Artwork] = []

        for artwork in self._repository.get_all():
            if category is not None and artwork.category != category:
                continue

            if terms:
                searchable_text = get_searchable_text(artwork)

                if not all(
                    term in searchable_text for term in terms
                ):
                    continue

            filtered_artworks.append(artwork)

        sorted_artworks = sort_artworks(
            filtered_artworks,
            sort,
        )

        total = len(sorted_artworks)
        total_pages = (total + page_size - 1) // page_size

        current_page = min(
            max(1, page),
            max(1, total_pages),
        )

        start_index = (current_page - 1) * page_size

        return ArtworkPage(
            items=sorted_artworks[
                start_index:start_index + page_size
            ],
            total=total,
            page=current_page,
            page_size=page_size,
            total_pages=total_pages,
        )

    def get_featured(self) -> list[Artwork]:
        return list(self._repository.get_all()[:4])

    def get_category_previews(self) -> list[CategoryPreview]:
        artworks = self._repository.get_all()
        previews: list[CategoryPreview] = []

        for category in ArtworkCategory:
            candidates = [
                artwork
                for artwork in artworks
                if artwork.category == category
            ]

            if not candidates:
                continue

            preview = next(
                (
                    artwork
                    for artwork in candidates
                    if artwork.is_highlight
                ),
                candidates[0],
            )

            previews.append(
                CategoryPreview(
                    category=category,
                    artwork=preview,
                )
            )

        return previews

    def get_related(self, artwork: Artwork) -> list[Artwork]:
        return [
            candidate
            for candidate in self._repository.get_all()
            if candidate.category == artwork.category
            and candidate.object_id != artwork.object_id
        ][:4]