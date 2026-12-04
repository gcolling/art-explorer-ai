import json
from pathlib import Path

import pytest
from pydantic import ValidationError

from app.repositories.artwork_repository import ArtworkRepository


def test_repository_loads_all_artworks(repository):
    artworks = repository.get_all()

    assert len(artworks) == 4
    assert [artwork.object_id for artwork in artworks] == [
        101, 102, 103, 104
    ]


def test_repository_retrieves_artwork_by_id(repository):
    artwork = repository.get_by_id(101)

    assert artwork is not None
    assert artwork.title == "Study 10"


def test_repository_returns_none_for_unknown_id(repository):
    assert repository.get_by_id(999) is None


def test_repository_rejects_duplicate_ids(fixture_path):
    records = json.loads(
        fixture_path.read_text(encoding="utf-8")
    )

    records.append(records[0])

    fixture_path.write_text(
        json.dumps(records),
        encoding="utf-8",
    )

    with pytest.raises(ValueError, match="duplicate object IDs"):
        ArtworkRepository(fixture_path)


def test_repository_rejects_invalid_category(fixture_path):
    records = json.loads(
        fixture_path.read_text(encoding="utf-8")
    )

    records[0]["category"] = "invalid-category"

    fixture_path.write_text(
        json.dumps(records),
        encoding="utf-8",
    )

    with pytest.raises(ValidationError):
        ArtworkRepository(fixture_path)


def test_repository_rejects_missing_required_field(fixture_path):
    records = json.loads(
        fixture_path.read_text(encoding="utf-8")
    )

    del records[0]["title"]

    fixture_path.write_text(
        json.dumps(records),
        encoding="utf-8",
    )

    with pytest.raises(ValidationError):
        ArtworkRepository(fixture_path)


def test_committed_fixture_is_valid():
    path = (
        Path(__file__).resolve().parents[1]
        / "data"
        / "artworks.sample.json"
    )

    repository = ArtworkRepository(path)

    assert len(repository.get_all()) == 24