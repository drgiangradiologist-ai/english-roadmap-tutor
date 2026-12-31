"use client";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import type { Accent } from "@/lib/curriculum/types";
import { pickVoice, speakText, speechSupported, stopSpeech } from "@/lib/flashcards/speech";

const NONE: SpeechSynthesisVoice[] = [];
let cache = NONE;

function subscribe(notify: () => void) {
  if (!speechSupported()) return () => {};
  // Chrome fills the voice list some time after the page loads.
  const refresh = () => {
    cache = window.speechSynthesis.getVoices();
    notify();
  };
  refresh();
  window.speechSynthesis.addEventListener?.("voiceschanged", refresh);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", refresh);
}

/** Reads English text with the browser's own US or UK voice, and stops when the component goes away. */
export function useSpeech(accent: Accent, rate = 0.95) {
  const voices = useSyncExternalStore(subscribe, () => cache, () => NONE);
  const supported = useSyncExternalStore(() => () => {}, speechSupported, () => true);
  const mine = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    if (mine.current) stopSpeech(mine.current);
    mine.current = null;
  }, []);
  useEffect(() => stop, [stop]);

  const speak = useCallback(
    (text: string, onDone?: () => void, as: Accent = accent) => {
      mine.current = speakText(text, as, rate, onDone);
    },
    [accent, rate],
  );
  return { speak, stop, supported, missingVoice: supported && voices.length > 0 && !pickVoice(voices, accent) };
}
