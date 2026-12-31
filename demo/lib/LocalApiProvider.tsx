"use client";
import { StoresProvider } from "@/components/StoresProvider";
import { installLocalApi } from "./local-api";
import { demoFlashcardStore, demoPronunciationStore } from "./store";

// Installed at module load (before any child effect runs), so components'
// fetch("/api/...") calls are answered in the browser.
if (typeof window !== "undefined") installLocalApi();

export function LocalApiProvider({ children }: { children: React.ReactNode }) {
  return <StoresProvider flashcards={demoFlashcardStore} pronunciation={demoPronunciationStore}>{children}</StoresProvider>;
}
