import type { Accent } from "@/lib/curriculum/types";

export const ACCENT_LANG: Record<Accent, "en-US" | "en-GB"> = { AmE: "en-US", BrE: "en-GB" };

/** Best installed voice for an accent, or null. Android reports "en_US", so the separator is normalised. */
export function pickVoice<V extends Pick<SpeechSynthesisVoice, "lang" | "name">>(voices: readonly V[], accent: Accent): V | null {
  const lang = ACCENT_LANG[accent].toLowerCase();
  const matches = voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang));
  return matches.find((v) => /natural|neural|enhanced|premium|google/i.test(v.name)) ?? matches[0] ?? null;
}
