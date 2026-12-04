from enum import Enum

from pydantic import BaseModel


class ArtworkCategory(str, Enum):
    PAINTING = "painting"
    SCULPTURE = "sculpture"
    DRAWING = "drawing"
    PRINT = "print"
    PHOTOGRAPHY = "photography"
    TEXTILES = "textiles"
    ARCHITECTURAL_ART = "architectural_art"
    MANUSCRIPTS_BOOKS = "manuscripts_books"
    DESIGN_COMMERCIAL_ART = "design_commercial_art"


class ArtworkSort(str, Enum):
    DEFAULT = "default"
    TITLE_ASC = "title-asc"
    TITLE_DESC = "title-desc"
    DATE_ASC = "date-asc"
    DATE_DESC = "date-desc"


class Artwork(BaseModel):
    object_id: int
    object_number: str | None

    title: str
    object_name: str | None
    department: str | None
    classification: str | None

    artist_name: str | None
    artist_role: str | None
    artist_bio: str | None
    artist_nationality: str | None
    artist_begin_date: int | None
    artist_end_date: int | None

    culture: str | None
    period: str | None
    dynasty: str | None
    reign: str | None

    object_date: str | None
    object_begin_date: int | None
    object_end_date: int | None

    medium: str | None
    dimensions: str | None

    geography_type: str | None
    city: str | None
    country: str | None
    region: str | None

    is_public_domain: bool
    is_highlight: bool
    tags: list[str]

    met_url: str | None
    object_wikidata_url: str | None
    artist_wikidata_url: str | None

    credit_line: str | None
    rights_and_reproduction: str | None

    category: ArtworkCategory

    image_url: str | None
    image_small_url: str | None
    has_image: bool


class ArtworkPage(BaseModel):
    items: list[Artwork]
    total: int
    page: int
    page_size: int
    total_pages: int


class CategoryPreview(BaseModel):
    category: ArtworkCategory
    artwork: Artwork