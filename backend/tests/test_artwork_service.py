import pytest

from app.models.artwork import ArtworkCategory, ArtworkSort


def search(
    service,
    *,
    query="",
    category=None,
    sort=ArtworkSort.DEFAULT,
    page=1,
    page_size=8,
):
    return service.search(
        query=query,
        category=category,
        sort=sort,
        page=page,
        page_size=page_size,
    )


def object_ids(artworks):
    return [artwork.object_id for artwork in artworks]


def test_default_collection_order(service):
    result = search(service)

    assert result.total == 4
    assert object_ids(result.items) == [101, 102, 103, 104]


@pytest.mark.parametrize(
    "query",
    ["Dürer", "durer", "DURER", "  Albrecht   Durer  "],
)
def test_search_ignores_case_accents_and_extra_spaces(service, query):
    result = search(service, query=query)

    assert object_ids(result.items) == [101, 102]


def test_search_requires_all_terms(service):
    result = search(service, query="durer forest")

    assert object_ids(result.items) == [101]


def test_searches_artwork_tags(service):
    result = search(service, query="forest")

    assert object_ids(result.items) == [101, 103, 104]


def test_filters_by_category(service):
    result = search(
        service,
        category=ArtworkCategory.PAINTING,
    )

    assert result.total == 3
    assert object_ids(result.items) == [101, 102, 104]


def test_combines_search_and_category(service):
    result = search(
        service,
        query="forest",
        category=ArtworkCategory.PAINTING,
    )

    assert object_ids(result.items) == [101, 104]


@pytest.mark.parametrize(
    "sort, expected",
    [
        (ArtworkSort.TITLE_ASC, [103, 104, 102, 101]),
        (ArtworkSort.TITLE_DESC, [101, 102, 104, 103]),
        (ArtworkSort.DATE_ASC, [103, 101, 104, 102]),
        (ArtworkSort.DATE_DESC, [104, 101, 103, 102]),
    ],
)
def test_sorting(service, sort, expected):
    result = search(service, sort=sort)

    assert object_ids(result.items) == expected


def test_sorting_preserves_original_collection_order(service):
    search(service, sort=ArtworkSort.TITLE_ASC)

    result = search(service)

    assert object_ids(result.items) == [101, 102, 103, 104]


def test_pagination(service):
    result = search(
        service,
        page=2,
        page_size=2,
    )

    assert result.total == 4
    assert result.total_pages == 2
    assert result.page == 2
    assert result.page_size == 2
    assert object_ids(result.items) == [103, 104]


def test_pagination_includes_partial_final_page(service):
    result = search(
        service,
        page=2,
        page_size=3,
    )

    assert result.total_pages == 2
    assert object_ids(result.items) == [104]


def test_out_of_range_page_is_clamped(service):
    result = search(
        service,
        page=999,
        page_size=2,
    )

    assert result.page == 2
    assert object_ids(result.items) == [103, 104]


def test_filtering_occurs_before_pagination(service):
    result = search(
        service,
        category=ArtworkCategory.PAINTING,
        page=2,
        page_size=2,
    )

    assert result.total == 3
    assert result.total_pages == 2
    assert object_ids(result.items) == [104]


def test_empty_search_result(service):
    result = search(service, query="nonexistent")

    assert result.items == []
    assert result.total == 0
    assert result.total_pages == 0
    assert result.page == 1


def test_featured_artworks(service):
    assert object_ids(service.get_featured()) == [
        101, 102, 103, 104
    ]


def test_category_previews_prefer_highlights(service):
    previews = {
        preview.category: preview.artwork.object_id
        for preview in service.get_category_previews()
    }

    assert previews == {
        ArtworkCategory.PAINTING: 102,
        ArtworkCategory.SCULPTURE: 103,
    }


def test_related_artworks_exclude_current_artwork(service):
    artwork = service.get_artwork(101)

    assert artwork is not None
    assert object_ids(service.get_related(artwork)) == [
        102, 104
    ]


def test_related_artworks_can_be_empty(service):
    artwork = service.get_artwork(103)

    assert artwork is not None
    assert service.get_related(artwork) == []