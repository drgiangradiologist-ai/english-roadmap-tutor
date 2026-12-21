"use client";
import { installLocalApi } from "./local-api";

// Installed at module load (before any child effect runs), so components'
// fetch("/api/...") calls are answered in the browser.
if (typeof window !== "undefined") installLocalApi();

export function LocalApiProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
