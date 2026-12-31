"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Store } from "@/lib/storage";

/** Saved state for a component. `state` is null until the browser storage has been read. */
export function useStoredState<T>(store: Store<T>) {
  const [state, setState] = useState<T | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  /** Latest state the browser refused to store; the page keeps working from it. */
  const unsaved = useRef<T | null>(null);

  useEffect(() => {
    const read = () => {
      if (!unsaved.current) setState(store.load());
    };
    read();
    // Another tab saved something.
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, [store]);

  const update = useCallback(
    (change: (s: T) => T) => {
      // Start from what is stored now, so a second open tab is not overwritten.
      const next = change(unsaved.current ?? store.load());
      setState(next);
      try {
        store.save(next);
        unsaved.current = null;
        setSaveFailed(false);
      } catch {
        unsaved.current = next;
        setSaveFailed(true);
      }
    },
    [store],
  );
  return { state, saveFailed, update };
}
