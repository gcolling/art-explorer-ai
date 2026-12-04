from typing import Annotated

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Path,
    Query,
    Request,
)

from app.models.artwork import (
    Artwork,
    ArtworkCategory,
    ArtworkPage,
    ArtworkSort,
    CategoryPreview,
)
from app.services.artwork_service import ArtworkService


router = APIRouter(
    prefix="/api/artworks",
    tags=["Artworks"],
)


def get_artwork_service(
    request: Request,
) -> ArtworkService:
    return request.app.state.artwork_service


ArtworkServiceDependency = Annotated[
    ArtworkService,
    Depends(get_artwork_service),
]

ObjectId = Annotated[int, Path(gt=0)]


@router.get("", response_model=ArtworkPage)
def search_artworks(
    service: ArtworkServiceDependency,
    q: Annotated[str, Query(max_length=200)] = "",
    category: ArtworkCategory | None = None,
    sort: ArtworkSort = ArtworkSort.DEFAULT,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 8,
) -> ArtworkPage:
    return service.search(
        query=q,
        category=category,
        sort=sort,
        page=page,
        page_size=page_size,
    )


@router.get("/featured", response_model=list[Artwork])
def get_featured_artworks(
    service: ArtworkServiceDependency,
) -> list[Artwork]:
    return service.get_featured()


@router.get("/categories", response_model=list[CategoryPreview])
def get_category_previews(
    service: ArtworkServiceDependency,
) -> list[CategoryPreview]:
    return service.get_category_previews()


@router.get("/{object_id}", response_model=Artwork)
def get_artwork(
    object_id: ObjectId,
    service: ArtworkServiceDependency,
) -> Artwork:
    artwork = service.get_artwork(object_id)

    if artwork is None:
        raise HTTPException(
            status_code=404,
            detail="Artwork not found.",
        )

    return artwork


@router.get("/{object_id}/related", response_model=list[Artwork])
def get_related_artworks(
    object_id: ObjectId,
    service: ArtworkServiceDependency,
) -> list[Artwork]:
    artwork = service.get_artwork(object_id)

    if artwork is None:
        raise HTTPException(
            status_code=404,
            detail="Artwork not found.",
        )

    return service.get_related(artwork)