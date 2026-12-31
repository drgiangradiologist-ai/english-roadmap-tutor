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
    const read = (e?: StorageEvent) => {
      // No key: everything was replaced (a restored backup, or deleted data), so nothing is left to protect.
      if (e && e.key === null) unsaved.current = null;
      if (!unsaved.current) setState(store.load());
    };
    read();
    // Another tab saved something, or notifyStorage was called in this one.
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

/** Tells every component of this tab that the browser storage was replaced. Browsers only tell the other tabs. */
export const notifyStorage = () => window.dispatchEvent(new StorageEvent("storage", { key: null }));
