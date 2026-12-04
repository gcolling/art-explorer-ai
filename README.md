# Art Explorer

Art Explorer is a full-stack artwork discovery application based on
The Metropolitan Museum of Art's Open Access collection.

The application provides a searchable gallery, detailed artwork
information and category-based discovery through a REST API.

## Features

- Responsive artwork gallery
- Keyword-based search
- Category filtering
- Alphabetical and chronological sorting
- Server-side pagination
- Detailed artwork presentation
- Category-based artwork discovery
- Museum metadata and source attribution
- Shareable exploration URLs
- Loading, error and retry states

## Technology stack

| Layer                 | Technologies                          |
| --------------------- | ------------------------------------- |
| Frontend              | React, TypeScript, Vite, Tailwind CSS |
| Routing               | React Router                          |
| Icons                 | Lucide React                          |
| Backend               | Python, FastAPI, Pydantic, Uvicorn    |
| Persistence           | JSON development fixture              |
| Dependency management | npm, uv                               |
| Frontend testing      | Vitest, React Testing Library         |
| Backend testing       | pytest, HTTPX                         |

## Getting started

### Prerequisites

- Git
- Node.js and npm
- Python
- uv

Use Node.js and Python versions compatible with the project's
dependency configuration.

### Backend

From the repository root:

```powershell
cd backend
uv sync --locked
uv run uvicorn app.main:app --app-dir src --reload
```

The backend exposes:

- API: http://127.0.0.1:8000
- Swagger UI: http://127.0.0.1:8000/docs
- OpenAPI specification: http://127.0.0.1:8000/openapi.json
- Health endpoint: http://127.0.0.1:8000/health

### Frontend

From the repository root, in a separate terminal:

```powershell
cd frontend
npm ci
npm run dev
```

The frontend is normally available at http://localhost:5173.

Both development servers must be running. Vite proxies requests
beginning with `/api` to the FastAPI backend.

## Architecture

```mermaid
flowchart LR
    Frontend[React Frontend]
    API[FastAPI]
    Service[Artwork Service]
    Repository[Artwork Repository]
    Data[JSON Fixture]

    Frontend <-->|HTTP / JSON| API
    API --> Service
    Service --> Repository
    Repository --> Data
```

The frontend handles presentation, navigation, user interactions
and asynchronous requests.

The backend handles data validation, artwork retrieval, searching,
filtering, sorting and pagination.

See [Technical Architecture](docs/architecture.md) for additional
implementation details.

## Testing

### Backend

From the repository root:

```powershell
cd backend
uv run python -m pytest -v
```

### Frontend

From the repository root:

```powershell
cd frontend
npm run test
npm run lint
npm run build
```

The backend tests use isolated synthetic datasets.

The frontend tests use mocked HTTP responses.

Neither automated test suite requires separately running
development servers.

## Data

Artwork metadata and images originate from The Metropolitan
Museum of Art's Open Access collection.

The application currently uses a development fixture containing
24 artwork records across nine categories.

The complete prepared dataset is not included in the repository.

See [Data Notes](docs/data-notes.md) for information about dataset
preparation, category normalization and image enrichment.

## Documentation

- [Technical Architecture](docs/architecture.md)
- [Data Notes](docs/data-notes.md)
- [Design and Asset Attribution](docs/design/README.md)

## Data sources

- [The Met Open Access dataset](https://github.com/metmuseum/openaccess)
- [The Met Collection API](https://metmuseum.github.io/)
