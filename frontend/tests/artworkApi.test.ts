import { describe, expect, it } from "vitest";

import {
  getArtworkPath,
  getRelatedArtworksPath,
  getArtworkSearchPath,
} from "../src/api/artworks";

import {
  isArtworkSort,
  normalizeSearchQuery,
  parsePage,
} from "../src/utils/artworkSearch";

import { ArtworkCategory, isArtworkCategory } from "../src/types/artwork";

describe("parsePage", () => {
  it.each([
    [null, 1],
    ["1", 1],
    ["3", 3],
    ["0", 1],
    ["-1", 1],
    ["abc", 1],
    ["1.5", 1],
    ["1e3", 1],
    ["9007199254740993", 1],
  ])("parses %s as %s", (value, expected) => {
    expect(parsePage(value)).toBe(expected);
  });
});

describe("normalizeSearchQuery", () => {
  it("removes surrounding whitespace", () => {
    expect(normalizeSearchQuery("  landscape  ")).toBe("landscape");
  });

  it("limits the query to 200 characters", () => {
    expect(normalizeSearchQuery("a".repeat(250))).toHaveLength(200);
  });

  it("does not split Unicode surrogate pairs", () => {
    const input = "a".repeat(199) + "\u{1F3A8}extra";

    expect(normalizeSearchQuery(input)).toBe("a".repeat(199) + "\u{1F3A8}");
  });
});

describe("artwork type guards", () => {
  it("accepts valid categories", () => {
    expect(isArtworkCategory("painting")).toBe(true);
  });

  it("rejects invalid categories", () => {
    expect(isArtworkCategory("banana")).toBe(false);
  });

  it("accepts valid sort options", () => {
    expect(isArtworkSort("date-asc")).toBe(true);
  });

  it("rejects invalid sort options", () => {
    expect(isArtworkSort("banana")).toBe(false);
  });
});

describe("artwork API paths", () => {
  it("constructs an artwork resource path", () => {
    expect(getArtworkPath(101)).toBe("/api/artworks/101");
  });

  it("constructs a related-artwork path", () => {
    expect(getRelatedArtworksPath(101)).toBe("/api/artworks/101/related");
  });

  it("omits default optional search parameters", () => {
    const path = getArtworkSearchPath({
      query: "",
      category: null,
      sort: "default",
      page: 1,
    });

    expect(path).toBe("/api/artworks?page=1&page_size=8");
  });

  it("encodes search terms and preserves parameters", () => {
    const path = getArtworkSearchPath({
      query: "Dürer & forest",
      category: ArtworkCategory.Painting,
      sort: "date-desc",
      page: 2,
    });

    const url = new URL(path, "http://localhost");

    expect(url.pathname).toBe("/api/artworks");
    expect(url.searchParams.get("q")).toBe("Dürer & forest");
    expect(url.searchParams.get("category")).toBe("painting");
    expect(url.searchParams.get("sort")).toBe("date-desc");
    expect(url.searchParams.get("page")).toBe("2");
    expect(url.searchParams.get("page_size")).toBe("8");
  });
});
