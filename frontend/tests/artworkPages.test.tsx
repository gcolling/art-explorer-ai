import { describe, expect, it, vi } from "vitest";

import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { MemoryRouter, Route, Routes } from "react-router";

import ExplorePage from "../src/pages/ExplorePage";
import ArtworkDetailPage from "../src/pages/ArtworkDetailPage";

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

function mockEmptyCollection() {
  const fetchMock = vi.fn<typeof fetch>().mockImplementation(async () =>
    jsonResponse({
      items: [],
      total: 0,
      page: 1,
      page_size: 8,
      total_pages: 0,
    }),
  );

  vi.stubGlobal("fetch", fetchMock);

  return fetchMock;
}

function renderExplore(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ExplorePage />
    </MemoryRouter>,
  );
}

function renderArtwork(path: string) {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});

  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/artworks/:objectId" element={<ArtworkDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ExplorePage", () => {
  it("applies category, search and sorting changes", async () => {
    const fetchMock = mockEmptyCollection();

    renderExplore("/explore?page=3");

    await screen.findByText("No artworks found");

    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/artworks?page=3&page_size=8",
      expect.anything(),
    );

    fireEvent.click(screen.getByRole("button", { name: "Paintings" }));

    await screen.findByText("No artworks found");

    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/artworks?category=painting&page=1&page_size=8",
      expect.anything(),
    );

    expect(
      screen
        .getByRole("button", { name: "Paintings" })
        .getAttribute("aria-pressed"),
    ).toBe("true");

    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "forest" },
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Search",
      }),
    );

    await screen.findByText("No artworks found");

    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/artworks?q=forest&category=painting&page=1&page_size=8",
      expect.anything(),
    );

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "date-desc" },
    });

    await screen.findByText("No artworks found");

    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/artworks?q=forest&category=painting&sort=date-desc&page=1&page_size=8",
      expect.anything(),
    );
  });

  it("sanitizes invalid URL parameters before requesting data", async () => {
    const fetchMock = mockEmptyCollection();

    renderExplore("/explore?category=banana&sort=invalid&page=-1");

    await screen.findByText("No artworks found");

    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/artworks?page=1&page_size=8",
      expect.anything(),
    );

    expect(
      screen
        .getByRole("button", { name: "All Categories" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });

  it("preserves sorting when clearing filters", async () => {
    const fetchMock = mockEmptyCollection();

    renderExplore("/explore?q=forest&category=painting&sort=date-desc");

    await screen.findByText("No artworks found");

    fireEvent.click(
      screen.getAllByRole("button", {
        name: "Clear filters",
      })[0],
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenLastCalledWith(
        "/api/artworks?sort=date-desc&page=1&page_size=8",
        expect.anything(),
      );
    });

    await screen.findByText("No artworks found");
  });
});

describe("ArtworkDetailPage", () => {
  it("rejects invalid IDs without making an API request", () => {
    const fetchMock = vi.fn<typeof fetch>();

    vi.stubGlobal("fetch", fetchMock);

    renderArtwork("/artworks/banana");

    expect(
      screen.getByRole("heading", {
        name: "Artwork not found",
      }),
    ).toBeDefined();

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("displays not found when the API returns 404", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ detail: "Artwork not found." }, 404),
      );

    vi.stubGlobal("fetch", fetchMock);

    renderArtwork("/artworks/999");

    await screen.findByRole("heading", {
      name: "Artwork not found",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("distinguishes server errors from missing artworks", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({}, 503));

    vi.stubGlobal("fetch", fetchMock);

    renderArtwork("/artworks/101");

    await screen.findByText("Unable to load this artwork.");

    expect(screen.getByRole("button", { name: "Try again" })).toBeDefined();

    expect(
      screen.queryByRole("heading", {
        name: "Artwork not found",
      }),
    ).toBeNull();

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
