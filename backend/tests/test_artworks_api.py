import pytest


def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_collection_response_contract(client):
    response = client.get("/api/artworks")

    assert response.status_code == 200

    body = response.json()

    assert set(body) == {
        "items",
        "total",
        "page",
        "page_size",
        "total_pages",
    }

    assert body["total"] == 4
    assert body["page"] == 1
    assert body["page_size"] == 8
    assert body["total_pages"] == 1
    assert len(body["items"]) == 4

    assert body["items"][0]["object_id"] == 101
    assert body["items"][0]["category"] == "painting"


def test_combined_search_parameters(client):
    response = client.get(
        "/api/artworks",
        params={
            "q": "forest",
            "category": "painting",
            "sort": "date-desc",
            "page": 1,
            "page_size": 1,
        },
    )

    assert response.status_code == 200

    body = response.json()

    assert body["total"] == 2
    assert body["total_pages"] == 2
    assert len(body["items"]) == 1
    assert body["items"][0]["object_id"] == 104


def test_empty_collection_response(client):
    response = client.get(
        "/api/artworks",
        params={"q": "nonexistent"},
    )

    assert response.status_code == 200

    assert response.json() == {
        "items": [],
        "total": 0,
        "page": 1,
        "page_size": 8,
        "total_pages": 0,
    }


def test_out_of_range_page(client):
    response = client.get(
        "/api/artworks",
        params={"page": 999, "page_size": 2},
    )

    assert response.status_code == 200
    assert response.json()["page"] == 2


def test_get_artwork_by_id(client):
    response = client.get("/api/artworks/101")

    assert response.status_code == 200

    body = response.json()

    assert body["object_id"] == 101
    assert body["title"] == "Study 10"
    assert body["artist_name"] == "Albrecht Dürer"


def test_missing_artwork_returns_404(client):
    response = client.get("/api/artworks/999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Artwork not found."


@pytest.mark.parametrize("object_id", ["banana", "0", "-1", "1.5"])
def test_invalid_artwork_id_returns_422(client, object_id):
    response = client.get(f"/api/artworks/{object_id}")

    assert response.status_code == 422


@pytest.mark.parametrize(
    "params",
    [
        {"category": "banana"},
        {"sort": "invalid"},
        {"page": 0},
        {"page": -1},
        {"page": "abc"},
        {"page": "1.5"},
        {"page_size": 0},
        {"page_size": 101},
        {"q": "a" * 201},
    ],
)
def test_invalid_query_parameters_return_422(client, params):
    response = client.get("/api/artworks", params=params)

    assert response.status_code == 422


def test_featured_endpoint(client):
    response = client.get("/api/artworks/featured")

    assert response.status_code == 200
    assert len(response.json()) == 4


def test_category_previews_endpoint(client):
    response = client.get("/api/artworks/categories")

    assert response.status_code == 200

    previews = {
        item["category"]: item["artwork"]["object_id"]
        for item in response.json()
    }

    assert previews == {
        "painting": 102,
        "sculpture": 103,
    }


def test_related_artworks_endpoint(client):
    response = client.get("/api/artworks/101/related")

    assert response.status_code == 200

    assert [
        artwork["object_id"]
        for artwork in response.json()
    ] == [102, 104]


def test_related_endpoint_for_missing_artwork(client):
    response = client.get("/api/artworks/999/related")

    assert response.status_code == 404