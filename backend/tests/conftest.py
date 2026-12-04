import json
from collections.abc import Iterator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

import app.main as main

from app.models.artwork import Artwork, ArtworkCategory
from app.repositories.artwork_repository import ArtworkRepository
from app.services.artwork_service import ArtworkService


def make_artwork(
    *,
    object_id: int,
    title: str,
    category: ArtworkCategory,
    artist_name: str | None = None,
    year: int | None = None,
    tags: list[str] | None = None,
    is_highlight: bool = False,
) -> Artwork:
    return Artwork(
        object_id=object_id,
        object_number=None,
        title=title,
        object_name=None,
        department=None,
        classification=None,
        artist_name=artist_name,
        artist_role=None,
        artist_bio=None,
        artist_nationality=None,
        artist_begin_date=None,
        artist_end_date=None,
        culture=None,
        period=None,
        dynasty=None,
        reign=None,
        object_date=str(year) if year is not None else None,
        object_begin_date=year,
        object_end_date=year,
        medium=None,
        dimensions=None,
        geography_type=None,
        city=None,
        country=None,
        region=None,
        is_public_domain=True,
        is_highlight=is_highlight,
        tags=tags if tags is not None else [],
        met_url=None,
        object_wikidata_url=None,
        artist_wikidata_url=None,
        credit_line=None,
        rights_and_reproduction=None,
        category=category,
        image_url=None,
        image_small_url=None,
        has_image=False,
    )


@pytest.fixture
def artworks() -> list[Artwork]:
    return [
        make_artwork(
            object_id=101,
            title="Study 10",
            category=ArtworkCategory.PAINTING,
            artist_name="Albrecht Dürer",
            year=1500,
            tags=["Forest"],
        ),
        make_artwork(
            object_id=102,
            title="Study 2",
            category=ArtworkCategory.PAINTING,
            artist_name="Albrecht Dürer",
            tags=["Portrait"],
            is_highlight=True,
        ),
        make_artwork(
            object_id=103,
            title="Marble Study",
            category=ArtworkCategory.SCULPTURE,
            year=-100,
            tags=["Forest"],
        ),
        make_artwork(
            object_id=104,
            title="Study 1",
            category=ArtworkCategory.PAINTING,
            artist_name="Test Artist",
            year=1800,
            tags=["Forest"],
        ),
    ]


@pytest.fixture
def fixture_path(
    tmp_path: Path,
    artworks: list[Artwork],
) -> Path:
    path = tmp_path / "artworks.json"

    records = [
        artwork.model_dump(mode="json")
        for artwork in artworks
    ]

    path.write_text(
        json.dumps(records, ensure_ascii=False),
        encoding="utf-8",
    )

    return path


@pytest.fixture
def repository(fixture_path: Path) -> ArtworkRepository:
    return ArtworkRepository(fixture_path)


@pytest.fixture
def service(repository: ArtworkRepository) -> ArtworkService:
    return ArtworkService(repository)


@pytest.fixture
def client(
    fixture_path: Path,
    monkeypatch: pytest.MonkeyPatch,
) -> Iterator[TestClient]:
    monkeypatch.setattr(main, "FIXTURE_PATH", fixture_path)

    with TestClient(main.app) as test_client:
        yield test_client