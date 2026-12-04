# Data Notes — The Metropolitan Museum of Art

## Data source

- **Dataset:** The Met Open Access collection metadata
- **Source:** https://github.com/metmuseum/openaccess
- **Original file:** `MetObjects.csv`
- **Additional source:** The Met Collection API — https://metmuseum.github.io/

The original CSV is preserved unchanged. Our application uses a cleaned subset.

## Relevant fields

We identified the following groups of metadata:

- **Identification:** `Object ID`, `Object Number`, `Title`, `Object Name`
- **Classification:** `Department`, `Classification`
- **Artist:** `Artist Display Name`, `Artist Role`, `Artist Display Bio`, `Artist Nationality`, artist dates
- **Dating:** `Object Date`, `Object Begin Date`, `Object End Date`, `Period`, `Dynasty`, `Reign`
- **Description:** `Medium`, `Dimensions`, `Culture`
- **Geography:** `Country`, `Region`, `City`, `Geography Type`
- **Discovery:** `Tags`
- **Links:** `Link Resource`, object and artist Wikidata URLs
- **Rights:** `Is Public Domain`, `Rights and Reproduction`, `Credit Line`

## Data observations

- The collection contains many object types, not only paintings and sculptures.
- `Object Name` values are highly varied and sometimes inconsistent in capitalization or wording.
- `Classification`, `Object Name`, and `Department` can help assign broader categories.
- `Tags` contains multiple values separated by `|`, such as `Landscapes|Mountains|Fog`.
- Artist, date, geographic, and descriptive information may be missing or incomplete.
- Some objects have unknown artists; these should not automatically be excluded.
- The CSV does not provide image URLs or reliably establish image availability.

## Inclusion and cleaning decisions

- Include only records where `Is Public Domain` is explicitly `True`.
- Keep valid objects from selected art categories.
- Normalize categories using `Classification`, `Object Name`, and selected department fallbacks.
- Deduplicate by `Object ID`.
- Keep missing optional metadata as `null`.
- Split `Tags` into arrays.
- Preserve original classification and object-name values.
- Export categorized records as JSONL for downstream data processing and database ingestion.

## Image handling

Image URLs are retrieved through The Met Collection API using
each artwork's object ID.

The enrichment process uses the `primaryImage` and
`primaryImageSmall` fields.

A public-domain flag does not guarantee image availability.

Image enrichment applies the following validation rules:

- The API response must correspond to the requested object ID.
- The API response must explicitly identify the artwork as public domain.
- Image URLs must use HTTPS.
- Image URLs must belong to `images.metmuseum.org`.
- At least one valid image URL must be available.
- When only one valid image URL is available, it is used for both
  full-size and thumbnail representations.

Enriched records contain the following additional fields:

| Field           | Description                             |
| --------------- | --------------------------------------- |
| image_url       | Full-size artwork image URL             |
| image_small_url | Smaller artwork image URL               |
| has_image       | Whether a usable image URL is available |

The enrichment process supports retries, request pacing and
resumption using previously enriched records.

Image files are not downloaded or stored locally.

## Data preparation pipeline

The source dataset is processed through the following stages:

```mermaid
flowchart TD
    CSV[MetObjects.csv]
    Prepare[prepare_met_data.py]
    Processed[artworks.jsonl]
    Enrich[enrich_met_images.py]
    Enriched[artworks_with_images.jsonl]
    FixtureScript[create_artwork_fixture.py]
    Fixture[artworks.sample.json]

    CSV --> Prepare
    Prepare --> Processed
    Processed --> Enrich
    Enrich --> Enriched
    Enriched --> FixtureScript
    FixtureScript --> Fixture
```

### Processing scripts

| Script                              | Responsibility                                        |
| ----------------------------------- | ----------------------------------------------------- |
| `scripts/prepare_met_data.py`       | Cleaning, filtering, normalization and categorization |
| `scripts/enrich_met_images.py`      | Image URL retrieval and validation                    |
| `scripts/create_artwork_fixture.py` | Development fixture generation                        |

### Generated datasets

| File                                        | Description                      |
| ------------------------------------------- | -------------------------------- |
| `data/processed/artworks.jsonl`             | Cleaned and categorized metadata |
| `data/processed/artworks_with_images.jsonl` | Image-enriched artwork records   |
| `backend/data/artworks.sample.json`         | Development fixture              |

JSONL files contain one JSON object per line and are intended
for data processing and database ingestion.

The development fixture uses a standard JSON array.

The complete generated datasets are excluded from version control.

## Development fixture

The development fixture provides a small, reproducible artwork
collection for local application development.

The fixture contains 24 artwork records distributed across
nine categories.

| Category                  | Records |
| ------------------------- | ------: |
| Painting                  |       4 |
| Sculpture                 |       4 |
| Drawing                   |       4 |
| Print                     |       4 |
| Photography               |       4 |
| Textiles                  |       1 |
| Architectural art         |       1 |
| Manuscripts and books     |       1 |
| Design and commercial art |       1 |
| Total                     |      24 |

Fixture generation uses a fixed random seed and prioritizes
artworks marked as highlights.

Selected records must have valid identifiers, supported
categories, public-domain status and usable image URLs.

The generated fixture is stored at:

`backend/data/artworks.sample.json`

The backend loads and validates the fixture during application
startup.

The fixture is included in version control to allow local
development without downloading and processing the complete
museum dataset.
