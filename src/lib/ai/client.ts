import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { z } from "zod";
import { env } from "../env";
import { checkRateLimit } from "../guardrails/rate-limit";

export type AiFeature = "tutor" | "writing" | "pronunciation" | "placement";
export type Effort = "low" | "medium" | "high";

export interface StructuredCall<T> {
  feature: AiFeature;
  model: string;
  system: string;
  /** Learner state + message. Keep it compact: the context window is a cost lever. */
  userContent: string;
  schema: z.ZodType<T>;
  effort: Effort;
  maxTokens: number;
  supabase: SupabaseClient;
  userId: string;
  lessonId?: string | null;
  /** Deterministic offline answer used when AI_PROVIDER=mock or no API key is configured. */
  mock: () => T;
  /** Short line stored in session_logs (no raw prompt). */
  summarize: (result: T) => string;
}

export type StructuredResult<T> =
  | { ok: true; data: T; status: "ok" | "retried"; model: string }
  | { ok: false; reason: "rate_limited"; retryAfterSeconds: number }
  | { ok: false; reason: "fallback"; message: string };

/** Safe text shown when the AI is unavailable or returns something we cannot validate. */
export const SAFE_FALLBACK_MESSAGE =
  "Trợ lý đang bận hoặc phản hồi chưa hợp lệ, nên mình chưa chấm được lượt này. Bài làm của bạn vẫn còn nguyên — hãy thử gửi lại sau ít giây, hoặc tiếp tục với bài tập trong học liệu.";

let anthropic: Anthropic | null = null;
function getClient(): Anthropic {
  if (!anthropic) {
    const e = env();
    anthropic = new Anthropic({
      apiKey: e.ANTHROPIC_API_KEY,
      timeout: e.AI_TIMEOUT_MS,
      maxRetries: 1,
    });
  }
  return anthropic;
}

/** Models that accept the server-side refusal fallback parameter. */
function supportsServerFallback(model: string): boolean {
  return /^claude-(opus-5|opus-5-5|sonnet-5-5|fable-5)/.test(model);
}

export function aiMode(): "anthropic" | "mock" {
  const e = env();
  if (e.AI_PROVIDER === "mock") return "mock";
  return e.ANTHROPIC_API_KEY ? "anthropic" : "mock";
}

export async function callStructured<T>(call: StructuredCall<T>): Promise<StructuredResult<T>> {
  const started = Date.now();
  const log = async (status: "ok" | "retried" | "fallback" | "error" | "rate_limited", extra: { model?: string; input?: number; output?: number; summary?: string } = {}) => {
    await call.supabase.from("session_logs").insert({
      user_id: call.userId,
      lesson_id: call.lessonId ?? null,
      feature: call.feature,
      model: extra.model ?? call.model,
      status,
      input_tokens: extra.input ?? null,
      output_tokens: extra.output ?? null,
      latency_ms: Date.now() - started,
      summary: extra.summary?.slice(0, 280) ?? null,
    });
  };

  const limit = await checkRateLimit(call.supabase, call.userId);
  if (!limit.allowed) {
    await log("rate_limited");
    return { ok: false, reason: "rate_limited", retryAfterSeconds: limit.retryAfterSeconds ?? 60 };
  }

  if (aiMode() === "mock") {
    const data = call.mock();
    await log("ok", { model: "mock", summary: call.summarize(data) });
    return { ok: true, data, status: "ok", model: "mock" };
  }

  const client = getClient();
  const fallbackParams = supportsServerFallback(call.model)
    ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }
    : {};

  let inputTokens = 0;
  let outputTokens = 0;

  for (let attempt = 1; attempt <= 2; attempt++) {
    const strictNote =
      attempt === 2
        ? "\n\nIMPORTANT: your previous answer could not be validated. Return ONLY one JSON object that matches the schema exactly, with every required field."
        : "";
    try {
      const response = await client.beta.messages.parse({
        model: call.model,
        max_tokens: call.maxTokens,
        system: [{ type: "text", text: call.system, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: call.userContent + strictNote }],
        output_config: { format: betaZodOutputFormat(call.schema), effort: call.effort },
        ...fallbackParams,
      });
      inputTokens += response.usage.input_tokens;
      outputTokens += response.usage.output_tokens;

      if (response.stop_reason === "refusal") break; // whole chain declined → safe fallback
      if (response.stop_reason === "max_tokens") continue; // truncated JSON → strict retry

      const validated = call.schema.safeParse(response.parsed_output);
      if (validated.success) {
        const status = attempt === 1 ? "ok" : "retried";
        await log(status, { model: response.model, input: inputTokens, output: outputTokens, summary: call.summarize(validated.data) });
        return { ok: true, data: validated.data, status, model: response.model };
      }
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError || err instanceof Anthropic.APIConnectionTimeoutError || err instanceof Anthropic.InternalServerError) {
        // Upstream overloaded or slow: do not hammer it with a second call.
        console.warn(`[ai:${call.feature}] upstream unavailable`, err.message);
        break;
      }
      if (err instanceof Anthropic.APIError) {
        console.error(`[ai:${call.feature}] API error ${err.status}`, err.message);
        break;
      }
      // Parse/validation errors thrown by the helper → retry once in strict mode.
      console.warn(`[ai:${call.feature}] attempt ${attempt} failed validation`);
    }
  }

  await log("fallback", { input: inputTokens || undefined, output: outputTokens || undefined });
  return { ok: false, reason: "fallback", message: SAFE_FALLBACK_MESSAGE };
}
