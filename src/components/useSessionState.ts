"use client";
import { useCallback, useEffect, useState } from "react";

/**
 * State that survives leaving the page and coming back (filters, chosen view), until the tab is closed.
 * Objects are merged over the initial value, so a field added later gets its default.
 */
export function useSessionState<T extends object>(name: string, initial: T) {
  const key = `ert-view-${name}`;
  const [state, setState] = useState(initial);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only available after mount
      if (saved && typeof saved === "object") setState((s) => ({ ...s, ...saved }));
    } catch {}
  }, [key]);
  const patch = useCallback(
    (change: Partial<T>) =>
      setState((s) => {
        const next = { ...s, ...change };
        try {
          sessionStorage.setItem(key, JSON.stringify(next));
        } catch {}
        return next;
      }),
    [key],
  );
  return [state, patch] as const;
}
