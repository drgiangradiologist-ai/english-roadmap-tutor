import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import type { LearnerProfileRow } from "@/lib/curriculum/types";
import { loadCurriculum } from "@/lib/data";
import type { GrammarProgressRow } from "@/lib/grammar/types";
import type { DeckCard } from "@/lib/srs/queue";
import { buildOverview, type VaultError } from "@/lib/today/overview";

/** One answer for the Today, review and search pages, which are drawn in the browser. */
export async function POST(req: Request) {
  const auth = await authedJson(req, z.object({}));
  if ("response" in auth) return auth.response;
  const { supabase, user } = auth;

  const [profile, curriculum, cards, errors, grammar] = await Promise.all([
    supabase.from("learner_profiles").select("*").eq("user_id", user.id).maybeSingle<LearnerProfileRow>(),
    loadCurriculum(supabase, user.id),
    supabase.from("srs_cards").select("id, card_type, front, back, due_at, ease_factor, interval_days, repetitions, lapses").eq("user_id", user.id).order("due_at").limit(1000),
    supabase.from("error_vault").select("id, error_type, original, correction, explanation, rule, source, occurrences, last_seen_at, resolved").eq("user_id", user.id).order("last_seen_at", { ascending: false }).limit(200),
    supabase.from("grammar_progress").select("topic_id, status, best_score, last_score, attempts, updated_at").eq("user_id", user.id),
  ]);
  const failed = profile.error ?? cards.error ?? errors.error ?? grammar.error;
  if (failed) {
    console.error("[overview] load failed", failed.message);
    return jsonError(500, "load_failed");
  }
  return NextResponse.json(
    buildOverview({
      ...curriculum,
      profile: profile.data,
      // Postgres sends numeric columns as text.
      cards: (cards.data as DeckCard[]).map((c) => ({ ...c, ease_factor: Number(c.ease_factor) })),
      errors: errors.data as VaultError[],
      grammar: grammar.data as GrammarProgressRow[],
    }),
  );
}
