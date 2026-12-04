from pathlib import Path

from pydantic import TypeAdapter

from app.models.artwork import Artwork


class ArtworkRepository:
    def __init__(self, fixture_path: Path) -> None:
        adapter = TypeAdapter(list[Artwork])

        artworks = adapter.validate_json(
            fixture_path.read_bytes()
        )

        self._artworks = tuple(artworks)

        self._artworks_by_id = {
            artwork.object_id: artwork
            for artwork in artworks
        }

        if len(self._artworks_by_id) != len(self._artworks):
            raise ValueError(
                "Artwork fixture contains duplicate object IDs."
            )

    def get_all(self) -> tuple[Artwork, ...]:
        return self._artworks

    def get_by_id(self, object_id: int) -> Artwork | None:
        return self._artworks_by_id.get(object_id)