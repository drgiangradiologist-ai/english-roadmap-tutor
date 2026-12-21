import { createHash } from "node:crypto";

export const TTS_MAX_CHARS = 300;
export const TTS_SPEEDS = [0.6, 0.75, 0.9, 1.0, 1.15] as const;

/** Normalises inputs so equivalent requests hit the same cache entry. */
export function normalizeTtsInput(text: string, voice: string, speed: number) {
  const cleanText = text.replace(/\s+/g, " ").trim().slice(0, TTS_MAX_CHARS);
  const cleanSpeed = Math.round(Math.min(1.5, Math.max(0.5, speed)) * 100) / 100;
  return { text: cleanText, voice: voice.trim(), speed: cleanSpeed };
}

/** Cache key = sha256(text | voice | speed) as required by the spec. */
export function ttsCacheKey(text: string, voice: string, speed: number): string {
  const n = normalizeTtsInput(text, voice, speed);
  return createHash("sha256").update(`${n.text}|${n.voice}|${n.speed.toFixed(2)}`).digest("hex");
}
