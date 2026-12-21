import { NextResponse } from "next/server";
import { z } from "zod";
import { authedJson, jsonError } from "@/lib/api";
import { reviewCard } from "@/lib/srs/sm2";

const BodySchema = z.object({
  cardId: z.string().uuid(),
  grade: z.enum(["again", "hard", "good", "easy"]),
});

export async function POST(req: Request) {
  const auth = await authedJson(req, BodySchema);
  if ("response" in auth) return auth.response;
  const { supabase, user, body } = auth;

  // RLS guarantees the card belongs to this user; the explicit filter is defence in depth.
  const { data: card } = await supabase
    .from("srs_cards")
    .select("id, ease_factor, interval_days, repetitions, lapses, error_id")
    .eq("id", body.cardId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!card) return jsonError(404, "card_not_found");

  const next = reviewCard(
    { ease_factor: Number(card.ease_factor), interval_days: card.interval_days, repetitions: card.repetitions, lapses: card.lapses },
    body.grade,
  );

  const { error } = await supabase
    .from("srs_cards")
    .update({
      ease_factor: next.ease_factor,
      interval_days: next.interval_days,
      repetitions: next.repetitions,
      lapses: next.lapses,
      due_at: next.due_at.toISOString(),
      last_reviewed_at: new Date().toISOString(),
    })
    .eq("id", card.id)
    .eq("user_id", user.id);
  if (error) return jsonError(500, "update_failed");

  // An error card recalled well 3 times in a row is marked resolved in the vault.
  if (card.error_id && next.repetitions >= 3) {
    await supabase.from("error_vault").update({ resolved: true }).eq("id", card.error_id).eq("user_id", user.id);
  }

  return NextResponse.json({ due_at: next.due_at, interval_days: next.interval_days });
}
