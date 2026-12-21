import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { callStructured } from "@/lib/ai/client";
import { loadLearnerContext } from "@/lib/ai/context";
import { mockPronunciation } from "@/lib/ai/mock";
import { PRONUNCIATION_SYSTEM_PROMPT } from "@/lib/ai/prompts";
import { PronunciationFeedbackSchema, enforcePronunciationLimits } from "@/lib/ai/schemas";
import { saveCorrections } from "@/lib/ai/vault";
import { languagePolicyText } from "@/lib/curriculum/levels";
import { alignWords, normalizeWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import { env } from "@/lib/env";

/**
 * Pronunciation check. Speech-to-text runs in the browser; only the transcript reaches
 * the server, so no raw audio is uploaded or stored.
 */
const BodySchema = z.object({
  lessonId: z.string().max(100).nullable().optional(),
  target: z.string().trim().min(1).max(300),
  transcript: z.string().trim().max(500),
  confidence: z.number().min(0).max(1).nullable().optional(),
});

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  const ctx = await loadLearnerContext(supabase, user.id, body.lessonId);
  if (!ctx) return jsonError(409, "onboarding_required");

  const diff = alignWords(body.target, body.transcript);
  const accuracy = wordAccuracy(body.target, body.transcript);

  // Perfect recognition: no AI call needed (saves cost and latency).
  if (accuracy === 1) {
    return NextResponse.json({ fallback: false, accuracy, diff, feedback: { summary: "Hệ thống nhận diện đúng toàn bộ câu. Tuyệt vời!", issues: [], next_task: { type: "speak", instruction: "Thử lại ở tốc độ tự nhiên (1.0×) và chú ý ngữ điệu cuối câu." } } });
  }

  const targetWords = new Set(normalizeWords(body.target));
  const verified = ctx.vocab
    .filter((v) => v.ipa_bre && targetWords.has(v.headword.toLowerCase()))
    .map((v) => `- ${v.headword}: BrE ${v.ipa_bre} | AmE ${v.ipa_ame}`);
  const pairs = (ctx.lesson?.content.minimal_pairs ?? [])
    .filter((p) => targetWords.has(p.a) || targetWords.has(p.b))
    .map((p) => `- ${p.a} ${p.ipa_a} / ${p.b} ${p.ipa_b}`);

  const userContent = [
    `LANGUAGE POLICY: ${languagePolicyText(ctx.stage)}`,
    `PREFERRED ACCENT: ${ctx.profile.accent}`,
    `TARGET: ${body.target}`,
    `HEARD: ${body.transcript || "(nothing recognised)"}`,
    `RECOGNITION CONFIDENCE: ${body.confidence ?? "unknown"}`,
    `ALIGNMENT:\n${diff.map((d) => (d.op === "match" ? `= ${d.target}` : d.op === "substitute" ? `~ ${d.target} → heard "${d.actual}"` : d.op === "missing" ? `- ${d.target} (not heard)` : `+ "${d.actual}" (extra)`)).join("\n")}`,
    `VERIFIED IPA:\n${[...verified, ...pairs].join("\n") || "(none for these words)"}`,
  ].join("\n\n");

  const e = env();
  const result = await callStructured({
    feature: "pronunciation",
    model: e.AI_MODEL_LIGHT,
    system: PRONUNCIATION_SYSTEM_PROMPT,
    userContent,
    schema: PronunciationFeedbackSchema,
    effort: "low",
    maxTokens: 2000,
    supabase,
    userId: user.id,
    lessonId: ctx.lesson?.id ?? null,
    mock: () => mockPronunciation(diff),
    summarize: (f) => `pronunciation acc ${accuracy}; ${f.issues.map((i) => i.word).join(", ")}`,
  });

  if (!result.ok) {
    if (result.reason === "rate_limited") return jsonError(429, "rate_limited", { retryAfterSeconds: result.retryAfterSeconds });
    // Deterministic diff is still useful without the AI explanation.
    return NextResponse.json({ fallback: true, accuracy, diff, message: result.message });
  }

  const feedback = enforcePronunciationLimits(result.data);
  await saveCorrections(
    supabase,
    user.id,
    feedback.issues.map((i) => ({ error_type: "pronunciation" as const, original: i.heard_as ? `${i.word} (nghe thành "${i.heard_as}")` : i.word, correction: i.word, explanation: i.tip, rule: "pronunciation focus" })),
    "speaking",
    ctx.lesson?.id ?? null,
  );
  return NextResponse.json({ fallback: false, accuracy, diff, feedback });
}
