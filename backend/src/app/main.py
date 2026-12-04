from collections.abc import AsyncGenerator
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI

from app.repositories.artwork_repository import (
    ArtworkRepository,
)
from app.routers.artworks import router as artworks_router
from app.services.artwork_service import ArtworkService


FIXTURE_PATH = (
    Path(__file__).resolve().parents[2]
    / "data"
    / "artworks.sample.json"
)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    repository = ArtworkRepository(FIXTURE_PATH)

    app.state.artwork_service = ArtworkService(repository)

    yield


app = FastAPI(
    title="Art Explorer API",
    description="Artwork discovery and exploration API.",
    version="0.1.0",
    lifespan=lifespan,
)


@app.get("/health", tags=["Health"])
def health() -> dict[str, str]:
    return {"status": "ok"}


app.include_router(artworks_router)