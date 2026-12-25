"use client";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { ACCENT_LANG, pickVoice } from "@/lib/flashcards/speech";

const NONE: SpeechSynthesisVoice[] = [];
let cache = NONE;
const supported = () => typeof window !== "undefined" && "speechSynthesis" in window;

function subscribe(notify: () => void) {
  if (!supported()) return () => {};
  // Chrome fills the voice list some time after the page loads.
  const refresh = () => {
    cache = window.speechSynthesis.getVoices();
    notify();
  };
  refresh();
  window.speechSynthesis.addEventListener?.("voiceschanged", refresh);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", refresh);
}

/** Reads English text with the browser's own US or UK voice. `onDone` runs when the reading ends by itself or fails, not when it is replaced or stopped. */
export function useSpeech(accent: Accent, rate = 0.95) {
  const voices = useSyncExternalStore(subscribe, () => cache, () => NONE);
  const ready = useSyncExternalStore(() => () => {}, supported, () => true);
  const voice = pickVoice(voices, accent);

  const current = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    current.current = null;
    if (supported()) window.speechSynthesis.cancel();
  }, []);
  useEffect(() => stop, [stop]);

  const speak = useCallback(
    (text: string, onDone?: () => void) => {
      if (!supported()) return;
      stop();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = ACCENT_LANG[accent];
      u.rate = rate;
      if (voice) u.voice = voice;
      u.onend = u.onerror = () => {
        if (current.current !== u) return;
        current.current = null;
        onDone?.();
      };
      current.current = u;
      window.speechSynthesis.speak(u);
    },
    [accent, rate, voice, stop],
  );
  return { speak, stop, supported: ready, missingVoice: ready && voices.length > 0 && !voice };
}
