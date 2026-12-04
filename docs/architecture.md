# Technical Architecture

## Overview

Art Explorer follows a client-server architecture with separate
presentation, application logic and persistence layers.

```mermaid
flowchart TD
    Browser[Browser]
    Frontend[React Frontend]
    Router[FastAPI Router]
    Service[Artwork Service]
    Repository[Artwork Repository]
    Fixture[JSON Fixture]
    Images[Met Museum Images]

    Browser --> Frontend
    Frontend <-->|HTTP / JSON| Router
    Router --> Service
    Service --> Repository
    Repository --> Fixture
    Browser -->|Image requests| Images
```

Artwork image files are retrieved directly by the browser using
the image URLs provided by the API.

The backend does not proxy or store artwork image files.

## Project structure

```text
art-explorer-ai/
├── backend/
│   ├── data/
│   ├── src/
│   │   └── app/
│   ├── tests/
│   ├── pyproject.toml
│   └── uv.lock
├── frontend/
│   ├── public/
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── package-lock.json
├── data/
├── docs/
└── scripts/
```

## Frontend

The frontend is implemented using React and TypeScript.

Its responsibilities include:

- Rendering artwork data
- Managing user interactions and navigation
- Constructing API requests
- Managing asynchronous request states
- Handling request failures and recovery

### Source structure

```text
frontend/src/
├── api/
├── components/
│   ├── artwork/
│   ├── common/
│   ├── explore/
│   ├── home/
│   └── layout/
├── data/
├── hooks/
├── pages/
├── types/
└── utils/
```

| Directory  | Responsibility                           |
| ---------- | ---------------------------------------- |
| api        | HTTP client and API endpoint definitions |
| components | Reusable presentation components         |
| data       | Static presentation data                 |
| hooks      | Reusable stateful React behavior         |
| pages      | Route-level components                   |
| types      | Domain models and API contracts          |
| utils      | Shared utility functions                 |

### Routing

| Route                 | Responsibility     |
| --------------------- | ------------------ |
| `/`                   | Discovery homepage |
| `/explore`            | Artwork collection |
| `/artworks/:objectId` | Artwork details    |
| Unmatched routes      | Not-found page     |

### State management

The browser URL is the source of truth for applied exploration
settings.

Supported query parameters include:

- `q`: Search query
- `category`: Selected artwork category
- `sort`: Collection ordering
- `page`: Requested page number

Example:

```text
/explore?q=landscape&category=painting&sort=date-asc&page=2
```

Unsubmitted search text is maintained separately as local
component state.

Search, category and sorting changes reset pagination.

React Router location state preserves temporary return-navigation
context when navigating between the gallery and artwork details.

The backend remains authoritative for matching records, result
counts and available pages.

### API communication

The API layer uses the native Fetch API.

A shared HTTP client handles JSON parsing and unsuccessful HTTP
status codes.

The `useApiResource` hook manages:

- Asynchronous data retrieval
- Loading, success and error states
- Request cancellation
- Obsolete response protection
- Manual retries

Requests are cancelled using AbortController when their associated
component unmounts or request parameters change.

Successful API responses are trusted to conform to the declared
TypeScript contracts. Independent runtime schema validation is
not implemented.

### Image presentation

Artwork gallery cards use cropped thumbnails with a consistent
aspect ratio.

Artwork detail pages use uncropped images that preserve the
original aspect ratio.

The shared image component supports fallback image URLs and
displays a placeholder when no usable image is available.

## Backend

The backend is implemented using Python, FastAPI and Pydantic.

Dependencies and virtual environments are managed using uv.

### Source structure

```text
backend/src/app/
├── models/
│   └── artwork.py
├── repositories/
│   └── artwork_repository.py
├── routers/
│   └── artworks.py
├── services/
│   └── artwork_service.py
└── main.py
```

### Architectural layers

| Layer        | Responsibility                                    |
| ------------ | ------------------------------------------------- |
| Models       | Data contracts and validation                     |
| Routers      | HTTP requests, parameter validation and responses |
| Services     | Collection processing and artwork selection       |
| Repositories | Data loading and record retrieval                 |

HTTP-specific concerns remain within the router layer.

The service and repository layers do not depend on HTTP status
codes or FastAPI request handling.

### Application lifecycle

The FastAPI lifespan function initializes the artwork repository
and service before the application starts accepting requests.

The fixture is loaded and validated once per application startup.

Invalid fixture records or duplicate object IDs prevent successful
repository initialization.

The initialized service is stored in application state and
accessed through FastAPI dependency injection.

### Persistence

Artwork records are stored in:

```text
backend/data/artworks.sample.json
```

The repository maintains:

- An ordered tuple containing the artwork collection.
- A dictionary indexed by artwork object ID.

Collection queries operate on in-memory records.

Individual artwork retrieval uses the indexed dictionary.

## REST API

### Endpoints

| Method | Endpoint                            | Description            |
| ------ | ----------------------------------- | ---------------------- |
| GET    | `/health`                           | Application health     |
| GET    | `/api/artworks`                     | Artwork collection     |
| GET    | `/api/artworks/featured`            | Featured artworks      |
| GET    | `/api/artworks/categories`          | Category previews      |
| GET    | `/api/artworks/{object_id}`         | Artwork details        |
| GET    | `/api/artworks/{object_id}/related` | Same-category artworks |

The OpenAPI specification is generated automatically by FastAPI.

Interactive API documentation is available at `/docs`.

### Collection parameters

| Parameter | Default | Description                          |
| --------- | ------- | ------------------------------------ |
| q         | Empty   | Search query, maximum 200 characters |
| category  | None    | Optional artwork category            |
| sort      | default | Collection ordering                  |
| page      | 1       | Positive page number                 |
| page_size | 8       | Records per page, between 1 and 100  |

### Sorting options

| Value      | Description               |
| ---------- | ------------------------- |
| default    | Original collection order |
| title-asc  | Title ascending           |
| title-desc | Title descending          |
| date-asc   | Oldest first              |
| date-desc  | Newest first              |

### Collection response

```json
{
  "items": [],
  "total": 0,
  "page": 1,
  "page_size": 8,
  "total_pages": 0
}
```

The `items` field contains an array of artwork records.

Requested pages exceeding the available range are clamped to
the final available page.

Empty collections return an empty array, zero total results,
zero total pages and a current page of one.

### HTTP status codes

| Status | Description                                     |
| ------ | ----------------------------------------------- |
| 200    | Successful request, including empty collections |
| 404    | Requested artwork does not exist                |
| 422    | Invalid request parameters                      |

Network failures and unexpected server errors are handled
separately by the frontend.

## Collection processing

```mermaid
flowchart LR
    Collection[Collection]
    Filter[Filtering]
    Sort[Sorting]
    Pagination[Pagination]
    Response[Response]

    Collection --> Filter
    Filter --> Sort
    Sort --> Pagination
    Pagination --> Response
```

### Keyword search

Search uses normalized substring matching against artwork
metadata.

Normalization consists of:

1. Unicode decomposition using NFD.
2. Removal of Unicode combining marks.
3. Lowercase conversion.
4. Splitting the query into whitespace-separated terms.

All query terms must match within the searchable artwork metadata.

Search does not implement relevance scoring, fuzzy matching,
stemming or semantic similarity.

### Sorting

Title sorting uses natural numeric ordering.

Chronological sorting uses the normalized artwork beginning date.

Missing dates appear last in both ascending and descending
chronological order.

Sorting does not modify the original collection.

### Artwork selection

Featured artworks consist of the first four collection records.

Category previews prefer artworks marked as highlights.

Related artworks consist of up to four other records belonging
to the current artwork's category.

The current artwork is excluded from related results.

## Testing

### Backend

Backend tests use pytest and FastAPI TestClient.

The suite covers:

- Repository loading and validation
- Duplicate object ID detection
- Keyword search and category filtering
- Sorting and pagination
- Artwork selection
- API contracts and HTTP status codes

Synthetic records and temporary fixture files isolate test
behavior from the development dataset.

### Frontend

Frontend tests use Vitest, React Testing Library and jsdom.

The suite covers:

- URL parameter parsing
- API path construction
- Asynchronous request states
- Request cancellation and retry
- Obsolete response handling
- Selected page interactions
- Artwork not-found and error states

HTTP requests are mocked during frontend testing.

## Development networking

The Vite development server proxies `/api` requests to:

```text
http://127.0.0.1:8000
```

This allows the frontend to use relative API URLs without
cross-origin requests during local development.

Production deployments require equivalent API routing.

## Current limitations

- Persistence uses a small JSON development fixture.
- Collection queries execute entirely in memory.
- Keyword search uses substring matching without relevance ranking.
- Related artwork selection is category-based.
- Frontend requests have no shared caching layer.
- API response types are not independently validated at runtime
  by the frontend.
- Full browser end-to-end testing is not implemented.
- Production deployment infrastructure is not configured.
