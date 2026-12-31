"use client";
import { useState } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { useTts } from "./useTts";

export function AudioButton({ text, accent, speed = 1, label }: { text: string; accent: Accent; speed?: number; label?: string }) {
  const [busy, setBusy] = useState(false);
  const play = useTts();
  return (
    <button
      type="button"
      aria-label={`Nghe: ${text}`}
      className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-full border-2 border-brand-100 bg-white px-3 py-1 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 active:scale-95 disabled:opacity-50"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await play(text, accent, speed);
        setBusy(false);
      }}
    >
      🔊 {label ?? accent}
    </button>
  );
}
