import Link from "next/link";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import { SKILL_LABEL, SKILLS, type LearnerProfileRow, type LessonRow, type ProgressRow, type Stage, type UnitRow } from "@/lib/curriculum/types";
import { buildRoadmap, nextLessonFrom, type LessonState } from "@/lib/progress/unlock";
import { ProgressBar } from "../ui";

const STATE_STYLE: Record<LessonState, string> = {
  locked: "border-transparent bg-white/60 text-slate-600",
  available: "border-brand-500 bg-white text-slate-900 shadow-sm hover:-translate-y-0.5 hover:shadow-md",
  in_progress: "border-amber-400 bg-amber-50 text-slate-900 hover:bg-amber-100",
  completed: "border-emerald-400 bg-emerald-50 text-slate-900 hover:bg-emerald-100",
};
const STATE_ICON: Record<LessonState, string> = { locked: "🔒", available: "▶", in_progress: "◐", completed: "✓" };
const STATE_LABEL: Record<LessonState, string> = { locked: "chưa mở khoá", available: "có thể học", in_progress: "đang học", completed: "đã xong" };
const STAGE_BG: Record<Stage, string> = { A1_A2: "bg-mint", B1: "bg-sky", B2: "bg-peach", C1_C2: "bg-lilac" };

/** The course by stage and unit. Used by the full app and by the static demo. */
export function RoadmapView({ profile, units, lessons, progress }: { profile: LearnerProfileRow; units: UnitRow[]; lessons: LessonRow[]; progress: ProgressRow[] }) {
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  const next = nextLessonFrom(roadmap, profile.stage!);
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="card flex flex-col justify-between gap-4">
          <div>
            <p className="text-sm text-slate-600">Trình độ hiện tại · {profile.daily_minutes} phút/ngày</p>
            <h1 className="text-3xl font-extrabold">{profile.level} · {STAGE_CONFIG[profile.stage!].label_vi}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {next ? <Link href={`/lesson/${next.id}`} className="btn-primary">Học tiếp: {next.title}</Link> : <span className="btn-ghost">Bạn đã hoàn thành các bài hiện có 🎉</span>}
            <Link href="/today" className="btn-ghost">Việc hôm nay</Link>
          </div>
        </div>
        <div className="card space-y-2">
          <p className="text-sm font-medium">Mức làm chủ kỹ năng</p>
          {SKILLS.map((s) => <ProgressBar key={s} label={SKILL_LABEL[s]} value={(profile.skill_mastery?.[s] ?? 0) / 100} text={`${profile.skill_mastery?.[s] ?? 0}%`} />)}
        </div>
      </section>
      <section className="grid gap-4 lg:grid-cols-4">
        {roadmap.map((stage) => {
          const cfg = STAGE_CONFIG[stage.stage];
          return (
            <div key={stage.stage} className={`card space-y-3 ${STAGE_BG[stage.stage]} ${stage.unlocked ? "" : "opacity-70"}`}>
              <div>
                <p className="text-sm font-bold text-brand-700">{cfg.levels.join("–")} {stage.unlocked ? "" : "· 🔒"}</p>
                <h2 className="text-lg font-bold">{stage.label_vi}</h2>
                <p className="text-sm text-slate-600">{SKILLS.map((s) => `${SKILL_LABEL[s]} ${cfg.weights[s]}%`).join(" · ")}</p>
                {!stage.unlocked && <p className="mt-1 text-sm text-slate-600">Mở khoá khi đạt ≥80% bài ở chặng trước.</p>}
              </div>
              {stage.units.map((u) => (
                <div key={u.id} className="space-y-2">
                  <h3 className="font-semibold">{u.title_vi}</h3>
                  <ol className="space-y-1.5">
                    {u.lessons.map((l) => {
                      const cls = `flex min-h-11 items-center gap-2 rounded-2xl border-2 px-3 py-2 transition ${STATE_STYLE[l.state]}`;
                      const inner = (
                        <>
                          <span aria-hidden className="w-5 text-center">{STATE_ICON[l.state]}</span>
                          <span className="flex-1">{l.title}<span className="sr-only">, {STATE_LABEL[l.state]}</span></span>
                          {l.score !== null && <span className="text-sm text-slate-600">{Math.round(l.score * 100)}%</span>}
                        </>
                      );
                      return <li key={l.id}>{l.state === "locked" ? <div className={cls}>{inner}</div> : <Link href={`/lesson/${l.id}`} className={cls}>{inner}</Link>}</li>;
                    })}
                  </ol>
                </div>
              ))}
            </div>
          );
        })}
      </section>
      <p className="text-sm text-slate-600"><Link href="/onboarding" className="underline">Làm lại bài xếp lớp</Link></p>
    </div>
  );
}
