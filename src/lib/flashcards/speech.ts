import type { Accent } from "@/lib/curriculum/types";

export const ACCENT_LANG: Record<Accent, "en-US" | "en-GB"> = { AmE: "en-US", BrE: "en-GB" };

/** Best installed voice for an accent, or null. Android reports "en_US", so the separator is normalised. */
export function pickVoice<V extends Pick<SpeechSynthesisVoice, "lang" | "name">>(voices: readonly V[], accent: Accent): V | null {
  const lang = ACCENT_LANG[accent].toLowerCase();
  const matches = voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang));
  return matches.find((v) => /natural|neural|enhanced|premium|google/i.test(v.name)) ?? matches[0] ?? null;
}

export const speechSupported = () => typeof window !== "undefined" && "speechSynthesis" in window;

/** The reading in progress. Kept here also because Chrome drops the end event of an utterance nobody references. */
let current: SpeechSynthesisUtterance | null = null;

/** Reads English text with the browser's voice, replacing whatever is being read. `onDone` runs when the reading ends by itself or fails, not when it is replaced or stopped. */
export function speakText(text: string, accent: Accent, rate: number, onDone?: () => void): SpeechSynthesisUtterance | null {
  if (!speechSupported()) return null;
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = ACCENT_LANG[accent];
  u.rate = rate;
  const voice = pickVoice(window.speechSynthesis.getVoices(), accent);
  if (voice) u.voice = voice;
  u.onend = u.onerror = () => {
    if (current !== u) return;
    current = null;
    onDone?.();
  };
  current = u;
  window.speechSynthesis.speak(u);
  return u;
}

/** Stops the reading. With `only`, stops it only if that reading is still the current one. */
export function stopSpeech(only?: SpeechSynthesisUtterance | null): void {
  if (!speechSupported() || (only !== undefined && only !== current)) return;
  current = null;
  window.speechSynthesis.cancel();
}
