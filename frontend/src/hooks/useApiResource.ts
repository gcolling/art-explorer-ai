import { useEffect, useMemo, useState } from "react";

import { fetchJson } from "../api/client";

type ApiState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: unknown };

type RequestIdentity = {
  path: string;
  attempt: number;
};

type SettledRequest<T> = {
  request: RequestIdentity;
  state: ApiState<T>;
};

export function useApiResource<T>(path: string) {
  const [attempt, setAttempt] = useState(0);

  const request = useMemo(() => ({ path, attempt }), [path, attempt]);

  const [settled, setSettled] = useState<SettledRequest<T> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchJson<T>(request.path, controller.signal)
      .then((data) => {
        if (active) {
          setSettled({
            request,
            state: { status: "success", data },
          });
        }
      })
      .catch((error: unknown) => {
        if (active && !controller.signal.aborted) {
          setSettled({
            request,
            state: { status: "error", error },
          });
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [request]);

  const state: ApiState<T> =
    settled !== null && settled.request === request
      ? settled.state
      : { status: "loading" };

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}
