import Link from "next/link";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import type { LearnerProfileRow, LessonRow, UnitRow, VocabRow } from "@/lib/curriculum/types";
import { LessonMaterial } from "../LessonMaterial";
import { TutorPane } from "../TutorPane";

/** A roadmap lesson the learner may open. `lessons` and `vocab` may hold more than this lesson's. */
export function LessonView({ profile, unit, lesson, lessons, vocab, completed }: { profile: LearnerProfileRow; unit: UnitRow; lesson: LessonRow; lessons: LessonRow[]; vocab: VocabRow[]; completed: boolean }) {
  const next = lessons.find((l) => l.unit_id === unit.id && l.order_index === lesson.order_index + 1);
  const words = vocab.filter((v) => v.lesson_id === lesson.id && (!v.domain || profile.domains.includes(v.domain)));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <Link href="/roadmap" className="text-sm text-slate-600 hover:underline">← {unit.title_vi}</Link>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-slate-600">🎯 {lesson.objective}</p>
        </div>
        <span className="chip bg-brand-100 text-brand-700">{STAGE_CONFIG[unit.stage].levels.join("–")} · {lesson.kind} · ~{lesson.est_minutes} phút</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <LessonMaterial lesson={lesson} vocab={words} accent={profile.accent} alreadyCompleted={completed} nextLessonId={next?.id ?? null} />
        <TutorPane lessonId={lesson.id} hasRoleplay={!!lesson.content.roleplay} roleplayGoal={lesson.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
      </div>
    </div>
  );
}
