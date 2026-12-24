import Link from "next/link";
import { STAGE_CONFIG } from "@/lib/curriculum/levels";
import { SKILLS, type Skill } from "@/lib/curriculum/types";
import { loadCurriculum, loadLearner } from "@/lib/data";
import { buildRoadmap, nextLessonFrom, type LessonState } from "@/lib/progress/unlock";

const SKILL_VI: Record<Skill, string> = { listening: "Nghe", speaking: "Nói", reading: "Đọc", writing: "Viết" };
const STATE_STYLE: Record<LessonState, string> = {
  locked: "border-transparent bg-white/60 text-slate-600",
  available: "border-brand-500 bg-white text-slate-900 shadow-sm hover:-translate-y-0.5 hover:shadow-md",
  in_progress: "border-amber-400 bg-amber-50 text-slate-900 hover:bg-amber-100",
  completed: "border-emerald-400 bg-emerald-50 text-slate-900 hover:bg-emerald-100",
};
const STAGE_BG: Record<string, string> = { A1_A2: "bg-mint", B1: "bg-sky", B2: "bg-peach", C1_C2: "bg-lilac" };

const STATE_ICON: Record<LessonState, string> = { locked: "🔒", available: "▶", in_progress: "◐", completed: "✓" };

export default async function RoadmapPage() {
  const { supabase, user, profile } = await loadLearner();
  const { units, lessons, progress } = await loadCurriculum(supabase, user.id);
  const roadmap = buildRoadmap(profile.stage!, units, lessons, progress, profile.domains);
  const next = nextLessonFrom(roadmap, profile.stage!);

  const { count: dueCount } = await supabase
    .from("srs_cards")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .lte("due_at", new Date().toISOString());

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="card flex flex-col justify-between gap-4">
          <div>
            <p className="text-sm text-slate-600">Trình độ hiện tại · {profile.daily_minutes} phút/ngày</p>
            <h1 className="text-3xl font-extrabold">{profile.level} · {STAGE_CONFIG[profile.stage!].label_vi}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {next ? (
              <Link href={`/lesson/${next.id}`} className="btn-primary">Học tiếp: {next.title}</Link>
            ) : (
              <span className="btn-ghost">Bạn đã hoàn thành các bài hiện có 🎉</span>
            )}
            <Link href="/review?quick=1" className="btn-ghost">Ôn tập nhanh ({dueCount ?? 0} thẻ đến hạn)</Link>
          </div>
        </div>
        <div className="card space-y-2">
          <p className="text-sm font-medium">Mức làm chủ kỹ năng</p>
          {SKILLS.map((s) => (
            <div key={s} className="text-sm">
              <div className="flex justify-between"><span>{SKILL_VI[s]}</span><span>{profile.skill_mastery?.[s] ?? 0}%</span></div>
              <div className="h-2.5 rounded-full bg-brand-100"><div className="h-2.5 rounded-full bg-brand-500 transition-all duration-700" style={{ width: `${profile.skill_mastery?.[s] ?? 0}%` }} /></div>
            </div>
          ))}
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
                <p className="text-sm text-slate-600">
                  Nghe {cfg.weights.listening}% · Nói {cfg.weights.speaking}% · Đọc {cfg.weights.reading}% · Viết {cfg.weights.writing}%
                </p>
                {!stage.unlocked && <p className="mt-1 text-sm text-slate-600">Mở khoá khi đạt ≥80% bài ở chặng trước.</p>}
              </div>
              {stage.units.map((u) => (
                <div key={u.id} className="space-y-2">
                  <p className="font-semibold">{u.title_vi}</p>
                  <ol className="space-y-1.5">
                    {u.lessons.map((l) => {
                      const inner = (
                        <>
                          <span aria-hidden className="w-5 text-center">{STATE_ICON[l.state]}</span>
                          <span className="flex-1">{l.title}</span>
                          {l.score !== null && <span className="text-sm text-slate-600">{Math.round(l.score * 100)}%</span>}
                        </>
                      );
                      return (
                        <li key={l.id}>
                          {l.state === "locked" ? (
                            <div className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 text-sm ${STATE_STYLE[l.state]}`}>{inner}</div>
                          ) : (
                            <Link href={`/lesson/${l.id}`} className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 text-sm ${STATE_STYLE[l.state]}`}>{inner}</Link>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
          );
        })}
      </section>
      <p className="text-sm text-slate-600">
        <Link href="/onboarding" className="underline">Làm lại bài xếp lớp</Link>
      </p>
    </div>
  );
}
