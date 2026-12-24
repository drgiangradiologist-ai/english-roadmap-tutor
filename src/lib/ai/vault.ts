import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Correction } from "./schemas";

type Source = "tutor" | "writing" | "speaking" | "placement" | "grammar";

/**
 * Persists validated corrections into the Error Vault (incrementing repeats via the
 * record_error RPC, which runs under the learner's RLS) and makes sure each error has an
 * SRS card so it comes back for review.
 */
export async function saveCorrections(supabase: SupabaseClient, userId: string, corrections: Correction[], source: Source, lessonId: string | null) {
  const saved: string[] = [];
  for (const c of corrections) {
    const { data: errorId, error } = await supabase.rpc("record_error", {
      p_error_type: c.error_type,
      p_original: c.original,
      p_correction: c.correction,
      p_explanation: c.explanation,
      p_rule: c.rule,
      p_source: source,
      p_lesson_id: lessonId,
    });
    if (error || !errorId) {
      console.error("[vault] record_error failed", error?.message);
      continue;
    }
    saved.push(errorId as string);
    await supabase.from("srs_cards").upsert(
      {
        user_id: userId,
        card_type: "error",
        error_id: errorId,
        front: `Sửa lỗi (${c.error_type}): "${c.original}"`,
        back: `${c.correction}\n— ${c.explanation}`,
      },
      { onConflict: "user_id,error_id", ignoreDuplicates: true },
    );
  }
  return saved;
}
