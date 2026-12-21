"use client";
import { useEffect, useState } from "react";
import { load, type DemoState } from "./store";

/** Reads demo state from localStorage after mount (static HTML has no user data). */
export function useDemoState() {
  const [state, setState] = useState<DemoState | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only available after mount
    setState(load());
  }, []);
  return [state, () => setState(load())] as const;
}
