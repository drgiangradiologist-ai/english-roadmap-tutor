"use client";
import { useCallback, useEffect, useState } from "react";
import { postApi } from "@/lib/client-api";
import type { GrammarProgressRow, GrammarStatus } from "@/lib/grammar/types";

/** Calls /api/grammar (answered in the browser by the static demo). Null means the call failed. */
export async function postGrammar<T>(body: unknown): Promise<T | null> {
  const res = await postApi<T>("/api/grammar", body);
  return res.ok ? res.data : null;
}

export function useGrammarProgress() {
  const [rows, setRows] = useState<Record<string, GrammarProgressRow>>({});
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    let live = true;
    void postGrammar<{ progress: GrammarProgressRow[] }>({ action: "list" }).then((r) => {
      if (!live) return;
      if (r) setRows(Object.fromEntries(r.progress.map((p) => [p.topic_id, p])));
      setState(r ? "ready" : "error");
    });
    return () => {
      live = false;
    };
  }, []);
  const put = useCallback((row: GrammarProgressRow) => setRows((x) => ({ ...x, [row.topic_id]: row })), []);
  const setStatus = useCallback(
    async (topicId: string, status: GrammarStatus) => {
      const r = await postGrammar<{ row: GrammarProgressRow }>({ action: "set_status", topicId, status });
      if (r) put(r.row);
      return !!r;
    },
    [put],
  );
  const statusOf = useCallback((id: string): GrammarStatus => rows[id]?.status ?? "new", [rows]);
  return { rows, state, put, setStatus, statusOf };
}
