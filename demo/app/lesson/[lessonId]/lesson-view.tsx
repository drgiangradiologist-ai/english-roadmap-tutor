"use client";
import Link from "next/link";
import { LessonMaterial } from "@/components/LessonMaterial";
import { TutorPane } from "@/components/TutorPane";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import { buildRoadmap } from "@/lib/progress/unlock";
import { NeedsProfile } from "@demo/lib/NeedsProfile";
import { lessons, units, vocab } from "@demo/lib/store";
import { useDemoState } from "@demo/lib/useDemoState";

export function LessonView({ lessonId }: { lessonId: string }) {
  const [state] = useDemoState();
  if (!state) return null;
  const profile = state.profile;
  if (!profile?.stage) return <NeedsProfile />;
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return <p>Không tìm thấy bài.</p>;
  const unit = units.find((u) => u.id === lesson.unit_id)!;
  const roadmap = buildRoadmap(profile.stage, units, lessons, state.progress, profile.domains);
  const lessonState = roadmap.flatMap((s) => s.units.flatMap((u) => u.lessons)).find((l) => l.id === lesson.id)?.state;
  if (!lessonState || lessonState === "locked") {
    return (
      <div className="card mx-auto max-w-md space-y-3 text-center">
        <p>🔒 Bài này chưa được mở khoá.</p>
        <Link href="/roadmap" className="btn-primary">Về lộ trình</Link>
      </div>
    );
  }
  const lessonVocab = vocab.filter((v) => v.lesson_id === lesson.id && (!v.domain || profile.domains.includes(v.domain)));
  const nextLesson = lessons.find((l) => l.unit_id === unit.id && l.order_index === lesson.order_index + 1);
  const cfg = STAGE_CONFIG[unit.stage];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <Link href="/roadmap" className="text-sm text-slate-600 hover:underline">← {unit.title_vi}</Link>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-slate-600">🎯 {lesson.objective}</p>
        </div>
        <span className="chip bg-brand-100 text-brand-700">{cfg.levels.join("–")} · {lesson.kind} · ~{lesson.est_minutes} phút</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <LessonMaterial lesson={lesson} vocab={lessonVocab} accent={profile.accent} alreadyCompleted={lessonState === "completed"} nextLessonId={nextLesson?.id ?? null} />
        <TutorPane lessonId={lesson.id} hasRoleplay={!!lesson.content.roleplay} roleplayGoal={lesson.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
      </div>
    </div>
  );
}
