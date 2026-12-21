import "server-only";
import { redirect } from "next/navigation";
import type { LearnerProfileRow, LessonRow, ProgressRow, UnitRow, VocabRow } from "./curriculum/types";
import { requireUser } from "./supabase/server";

/** Loads the signed-in learner's profile, sending them to onboarding if placement is not done. */
export async function loadLearner() {
  const { supabase, user } = await requireUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("learner_profiles").select("*").eq("user_id", user.id).maybeSingle<LearnerProfileRow>();
  if (!profile?.placement_completed_at || !profile.stage) redirect("/onboarding");
  return { supabase, user, profile };
}

export async function loadCurriculum(supabase: Awaited<ReturnType<typeof requireUser>>["supabase"], userId: string) {
  const [{ data: units }, { data: lessons }, { data: progress }] = await Promise.all([
    supabase.from("units").select("*").order("order_index"),
    supabase.from("lessons").select("id, unit_id, order_index, kind, title, objective, primary_skill, est_minutes, content").order("order_index"),
    supabase.from("user_progress").select("*").eq("user_id", userId),
  ]);
  return {
    units: (units ?? []) as UnitRow[],
    lessons: (lessons ?? []) as LessonRow[],
    progress: (progress ?? []) as ProgressRow[],
  };
}

export type { VocabRow };
