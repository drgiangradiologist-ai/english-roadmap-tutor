"use client";
import { useState } from "react";

export type Accent = "BrE" | "AmE";

const VOICE_FOR: Record<Accent, string> = { AmE: "en-US-Neural2-F", BrE: "en-GB-Neural2-A" };
const LANG_FOR: Record<Accent, string> = { AmE: "en-US", BrE: "en-GB" };

// Per-tab memo so replaying the same sentence never calls the server again.
const urlMemo = new Map<string, string | "browser">();

function speakWithBrowser(text: string, accent: Accent, speed: number) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANG_FOR[accent];
  u.rate = speed;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang === LANG_FOR[accent]);
  if (voice) u.voice = voice;
  window.speechSynthesis.speak(u);
  return true;
}

export async function playTts(text: string, accent: Accent, speed = 1) {
  const key = `${text}|${accent}|${speed}`;
  let target = urlMemo.get(key);
  if (!target) {
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, voice: VOICE_FOR[accent], speed }),
      });
      const json = (await res.json()) as { provider: string; url?: string };
      target = json.url ?? "browser";
    } catch {
      target = "browser";
    }
    urlMemo.set(key, target);
  }
  if (target === "browser") return speakWithBrowser(text, accent, speed);
  await new Audio(target).play();
  return true;
}

export function AudioButton({ text, accent, speed = 1, label }: { text: string; accent: Accent; speed?: number; label?: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Nghe: ${text}`}
      className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-full border-2 border-brand-100 bg-white px-3 py-1 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 active:scale-95 disabled:opacity-50"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await playTts(text, accent, speed);
        } finally {
          setBusy(false);
        }
      }}
    >
      🔊 {label ?? accent}
    </button>
  );
}
