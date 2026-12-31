"use client";
import { useCallback, useEffect, useState } from "react";
import { postApi } from "@/lib/client-api";
import type { Overview } from "@/lib/today/overview";

/** What the server knows about the learner. `reload` keeps the old data on screen until the new one is here. */
export function useOverview() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(async () => {
    const res = await postApi<Overview>("/api/overview", {});
    if (res.ok) setData(res.data);
    setError(res.ok ? null : res.message);
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the state is set when the answer arrives, not in this effect
    void reload();
  }, [reload]);
  return { data, error, reload };
}
