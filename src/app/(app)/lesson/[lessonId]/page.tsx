import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import type { LessonRow, UnitRow, VocabRow } from "@/lib/curriculum/types";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { buildRoadmap } from "@/lib/progress/unlock";
import { LessonMaterial } from "@/components/LessonMaterial";
import { TutorPane } from "@/components/TutorPane";

export default async function LessonPage({ params }: PageProps<"/lesson/[lessonId]">) {
  const { lessonId } = await params;
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);

  const lesson = lessons.find((l) => l.id === lessonId) as LessonRow | undefined;
  if (!lesson) notFound();
  const unit = units.find((u) => u.id === lesson.unit_id) as UnitRow;

  // Server-side lock check: a locked lesson cannot be opened by URL.
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  const state = roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).find((l) => l.id === lesson.id)?.state;
  if (!state || state === "locked") redirect("/roadmap");

  const { data: vocabRows } = await supabase.from("vocab_items").select("*").eq("lesson_id", lesson.id);
  const vocab = ((vocabRows ?? []) as VocabRow[]).filter((v) => !v.domain || profile.domains.includes(v.domain));

  const cfg = STAGE_CONFIG[unit.stage];
  const unitLessons = lessons.filter((l) => l.unit_id === unit.id).sort((a, b) => a.order_index - b.order_index);
  const nextLesson = unitLessons.find((l) => l.order_index === lesson.order_index + 1);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <Link href="/roadmap" className="text-sm text-slate-500 hover:underline">← {unit.title_vi}</Link>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-slate-600">🎯 {lesson.objective}</p>
        </div>
        <span className="chip bg-brand-100 text-brand-700">{cfg.levels.join("–")} · {lesson.kind} · ~{lesson.est_minutes} phút</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <LessonMaterial lesson={lesson} vocab={vocab} accent={profile.accent} alreadyCompleted={state === "completed"} nextLessonId={nextLesson?.id ?? null} />
        <TutorPane lessonId={lesson.id} hasRoleplay={!!lesson.content.roleplay} roleplayGoal={lesson.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
      </div>
    </div>
  );
}
