import { notFound, redirect } from "next/navigation";
import { LessonView } from "@/components/lesson/LessonView";
import type { VocabRow } from "@/lib/curriculum/types";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { lessonStates } from "@/lib/progress/unlock";

export default async function LessonPage({ params }: PageProps<"/lesson/[lessonId]">) {
  const { lessonId } = await params;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  const lesson = lessons.find((l) => l.id === lessonId);
  const unit = units.find((u) => u.id === lesson?.unit_id);
  if (!lesson || !unit) notFound();

  // Server-side lock check: a locked lesson cannot be opened by URL.
  const state = lessonStates(profile, units, lessons, progress).get(lesson.id) ?? "locked";
  if (state === "locked") redirect("/roadmap");

  const { data: vocab } = await supabase.from("vocab_items").select("*").eq("lesson_id", lesson.id);
  return <LessonView profile={profile} unit={unit} lesson={lesson} lessons={lessons} vocab={(vocab ?? []) as VocabRow[]} completed={state === "completed"} />;
}
