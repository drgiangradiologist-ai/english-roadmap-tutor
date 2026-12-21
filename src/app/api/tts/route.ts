import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { env } from "@/lib/env";
import { checkRateLimit } from "@/lib/guardrails/rate-limit";
import { createServiceClient } from "@/lib/supabase/server";
import { TTS_MAX_CHARS, normalizeTtsInput, ttsCacheKey } from "@/lib/tts/hash";

/** Voices we allow; anything else is rejected so the cache key space stays bounded. */
const VOICES = {
  "en-US-Neural2-F": "en-US",
  "en-US-Neural2-D": "en-US",
  "en-GB-Neural2-A": "en-GB",
  "en-GB-Neural2-B": "en-GB",
} as const;

const BodySchema = z.object({
  text: z.string().trim().min(1).max(TTS_MAX_CHARS),
  voice: z.enum(Object.keys(VOICES) as [keyof typeof VOICES, ...(keyof typeof VOICES)[]]),
  speed: z.number().min(0.5).max(1.5),
});

/**
 * Returns a playable URL for (text, voice, speed).
 * - Cache hit  → signed URL to the stored MP3 (no provider call).
 * - Cache miss → synthesise once with the configured provider, store, then sign.
 * - TTS_PROVIDER=browser → tells the client to use the Web Speech API (free, no storage).
 */
export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;
  const e = env();

  if (e.TTS_PROVIDER === "browser") return NextResponse.json({ provider: "browser" });

  const { text, voice, speed } = normalizeTtsInput(body.text, body.voice, body.speed);
  const hash = ttsCacheKey(text, voice, speed);
  const admin = createServiceClient();
  if (!admin || !e.GOOGLE_TTS_API_KEY) return NextResponse.json({ provider: "browser" });

  const { data: cached } = await supabase.from("audio_cache").select("storage_path").eq("hash", hash).maybeSingle();
  if (cached) {
    const { data: signed } = await admin.storage.from("tts").createSignedUrl(cached.storage_path, 60 * 60);
    if (signed) return NextResponse.json({ provider: "cache", url: signed.signedUrl, hash });
  }

  const limit = await checkRateLimit(supabase, user.id);
  if (!limit.allowed) return jsonError(429, "rate_limited", { retryAfterSeconds: limit.retryAfterSeconds });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(`https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(e.GOOGLE_TTS_API_KEY)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        input: { text },
        voice: { languageCode: VOICES[voice as keyof typeof VOICES], name: voice },
        audioConfig: { audioEncoding: "MP3", speakingRate: speed },
      }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`tts ${res.status}`);
    const json = (await res.json()) as { audioContent?: string };
    if (!json.audioContent) throw new Error("tts empty");
    const bytes = Buffer.from(json.audioContent, "base64");
    const path = `${hash.slice(0, 2)}/${hash}.mp3`;
    await admin.storage.from("tts").upload(path, bytes, { contentType: "audio/mpeg", upsert: true });
    await admin.from("audio_cache").upsert({ hash, text, voice, speed, storage_path: path, byte_size: bytes.length, provider: "google" });
    await supabase.from("session_logs").insert({ user_id: user.id, feature: "tts", model: voice, status: "ok", summary: `tts ${text.length} chars` });
    const { data: signed } = await admin.storage.from("tts").createSignedUrl(path, 60 * 60);
    return NextResponse.json({ provider: "google", url: signed?.signedUrl, hash });
  } catch (err) {
    console.warn("[tts] provider failed, falling back to browser speech", err);
    return NextResponse.json({ provider: "browser" });
  } finally {
    clearTimeout(timer);
  }
}
