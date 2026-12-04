import { describe, expect, it, vi } from "vitest";

import { act, renderHook, waitFor } from "@testing-library/react";

import { ApiError } from "../src/api/client";
import { useApiResource } from "../src/hooks/useApiResource";

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

function deferred<T>() {
  let resolve!: (value: T) => void;

  const promise = new Promise<T>((resolvePromise) => {
    resolve = resolvePromise;
  });

  return { promise, resolve };
}

describe("useApiResource", () => {
  it("starts in the loading state and exposes the response", async () => {
    const pending = deferred<Response>();

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockReturnValueOnce(pending.promise);

    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      useApiResource<string[]>("/api/artworks"),
    );

    expect(result.current.state.status).toBe("loading");

    await act(async () => {
      pending.resolve(jsonResponse(["Artwork A"]));
    });

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: "success",
        data: ["Artwork A"],
      });
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("preserves the HTTP status when a request fails", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({ detail: "Not found" }, 404));

    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useApiResource("/api/artworks/999"));

    await waitFor(() => {
      expect(result.current.state.status).toBe("error");
    });

    const state = result.current.state;

    if (state.status !== "error") {
      throw new Error("Expected an error state.");
    }

    expect(state.error).toBeInstanceOf(ApiError);
    expect(state.error).toMatchObject({ status: 404 });
  });

  it("exposes network failures", async () => {
    const error = new TypeError("Network unavailable");

    const fetchMock = vi.fn<typeof fetch>().mockRejectedValueOnce(error);

    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useApiResource("/api/artworks"));

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: "error",
        error,
      });
    });
  });

  it("can retry a failed request", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse({}, 503))
      .mockResolvedValueOnce(jsonResponse(["Recovered"]));

    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      useApiResource<string[]>("/api/artworks"),
    );

    await waitFor(() => {
      expect(result.current.state.status).toBe("error");
    });

    act(() => {
      result.current.retry();
    });

    expect(result.current.state.status).toBe("loading");

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: "success",
        data: ["Recovered"],
      });
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not refetch when the path is unchanged", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(jsonResponse(["Artwork A"]));

    vi.stubGlobal("fetch", fetchMock);

    const { result, rerender } = renderHook(
      ({ path }) => useApiResource<string[]>(path),
      {
        initialProps: {
          path: "/api/artworks",
        },
      },
    );

    await waitFor(() => {
      expect(result.current.state.status).toBe("success");
    });

    rerender({ path: "/api/artworks" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.state.status).toBe("success");
  });

  it("ignores an obsolete response after the path changes", async () => {
    const oldRequest = deferred<Response>();
    const newRequest = deferred<Response>();

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockReturnValueOnce(oldRequest.promise)
      .mockReturnValueOnce(newRequest.promise);

    vi.stubGlobal("fetch", fetchMock);

    const { result, rerender } = renderHook(
      ({ path }) => useApiResource<string[]>(path),
      {
        initialProps: {
          path: "/api/artworks?category=painting",
        },
      },
    );

    rerender({
      path: "/api/artworks?category=sculpture",
    });

    expect(result.current.state.status).toBe("loading");

    const oldSignal = fetchMock.mock.calls[0][1]?.signal;

    expect(oldSignal?.aborted).toBe(true);

    await act(async () => {
      newRequest.resolve(jsonResponse(["Sculpture A"]));
    });

    await waitFor(() => {
      expect(result.current.state).toEqual({
        status: "success",
        data: ["Sculpture A"],
      });
    });

    await act(async () => {
      oldRequest.resolve(jsonResponse(["Painting A"]));
    });

    expect(result.current.state).toEqual({
      status: "success",
      data: ["Sculpture A"],
    });
  });

  it("cancels the request when the component unmounts", () => {
    const pending = deferred<Response>();

    const fetchMock = vi
      .fn<typeof fetch>()
      .mockReturnValueOnce(pending.promise);

    vi.stubGlobal("fetch", fetchMock);

    const { unmount } = renderHook(() => useApiResource("/api/artworks"));

    const signal = fetchMock.mock.calls[0][1]?.signal;

    expect(signal?.aborted).toBe(false);

    unmount();

    expect(signal?.aborted).toBe(true);
  });
});
