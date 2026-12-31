"use client";
import Link from "next/link";
import { useState } from "react";
import { AudioButton } from "@/components/audio/AudioButton";
import { TutorPane } from "@/components/TutorPane";
import { getGrammarLesson, getGrammarTopic } from "@/content/grammar";
import { grammarReviews } from "@/content/grammar/sources";
import { GRAMMAR_SUGGESTIONS, stageOfGrammarLevel } from "@/lib/grammar/tutor";
import { GRAMMAR_STATUSES, STATUS_LABEL, TIER_CONFIG, type GrammarLesson } from "@/lib/grammar/types";
import { LevelBadge, RegisterBadge } from "./badges";
import { MindMap } from "./MindMap";
import { QuickCheck } from "./QuickCheck";
import { ReviewNote } from "./ReviewNote";
import { Timeline } from "./Timeline";
import { useGrammarProgress } from "./useGrammarProgress";

const PARTS = [
  { id: "tong-quan", title: "Tổng quan", icon: "🧭" },
  { id: "cong-thuc", title: "Công thức", icon: "🧱" },
  { id: "cach-dung", title: "Cách dùng & ngữ cảnh", icon: "💬" },
  { id: "luu-y", title: "Lưu ý & ngoại lệ", icon: "⚠️" },
  { id: "so-sanh", title: "So sánh đối chiếu", icon: "⚖️" },
  { id: "meo", title: "Mẹo ghi nhớ", icon: "💡" },
  { id: "loi-sai", title: "Lỗi sai thường gặp", icon: "🚫" },
  { id: "bai-tap", title: "Quick Check", icon: "✍️" },
] as const;

function Part({ n, children }: { n: number; children: React.ReactNode }) {
  const p = PARTS[n - 1];
  return (
    <section id={p.id} aria-labelledby={`${p.id}-title`} className="card scroll-mt-36 space-y-3">
      <h2 id={`${p.id}-title`} className="text-xl font-bold"><span aria-hidden>{p.icon}</span> {n}. {p.title}</h2>
      {children}
    </section>
  );
}

export function GrammarLessonView({ lessonId }: { lessonId: string }) {
  const lesson = getGrammarLesson(lessonId);
  return lesson ? <LessonBody lesson={lesson} /> : <p>Không tìm thấy bài ngữ pháp.</p>;
}

function LessonBody({ lesson }: { lesson: GrammarLesson }) {
  const { rows, state, put, setStatus, statusOf } = useGrammarProgress();
  const [tutorOpen, setTutorOpen] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const status = statusOf(lesson.id);
  const best = rows[lesson.id]?.best_score ?? null;
  const tier = TIER_CONFIG[lesson.tier];

  function askTutor() {
    setTutorOpen(true);
    // The drawer (phone) or side panel (desktop) is in the page after this render.
    requestAnimationFrame(() => document.getElementById("tutor-input")?.focus());
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Link href="/grammar" className="text-sm text-slate-600 hover:underline">← Ngữ pháp · {tier.label} {tier.label_vi}</Link>
        <h1 className="text-3xl font-extrabold">{lesson.title_vi} <LevelBadge level={lesson.level} /></h1>
        <p className="font-semibold text-brand-700">{lesson.title}</p>
        <p className="text-slate-700">{lesson.summary}</p>
        <div role="group" aria-label="Trạng thái học" className="flex flex-wrap items-center gap-2">
          {GRAMMAR_STATUSES.map((s) => (
            <button key={s} type="button" disabled={state === "loading"} aria-pressed={state !== "loading" && status === s} onClick={async () => setSaveError(!(await setStatus(lesson.id, s)))} className={`min-h-10 rounded-full border-2 px-3.5 text-sm font-semibold transition ${state !== "loading" && status === s ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-brand-200"}`}>{STATUS_LABEL[s]}</button>
          ))}
          {best !== null && <span className="text-sm text-slate-600">Quick Check cao nhất: {Math.round(best * 100)}%</span>}
        </div>
        {saveError && <p role="alert" className="text-sm text-rose-700">Chưa lưu được trạng thái. Hãy thử lại.</p>}
      </div>

      <nav aria-label="Các phần của bài" className="sticky top-[65px] z-20 -mx-4 overflow-x-auto border-b border-brand-100 bg-white/95 px-4 py-2 backdrop-blur-md">
        <ol className="flex gap-2">
          {PARTS.map((p, i) => <li key={p.id}><a href={`#${p.id}`} className="block whitespace-nowrap rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">{i + 1}. {p.title}</a></li>)}
        </ol>
      </nav>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 space-y-4">
          <Part n={1}>
            <p className="text-lg">{lesson.bigPicture.purpose}</p>
            {lesson.bigPicture.diagram && <MindMap data={lesson.bigPicture.diagram} />}
            {lesson.timelines.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold">Trục thời gian</h3>
                <div className="grid gap-3 xl:grid-cols-2">{lesson.timelines.map((t) => <Timeline key={t.title} data={t} />)}</div>
              </div>
            )}
          </Part>

          <Part n={2}>
            {lesson.forms.map((f) => (
              <div key={f.title} className="overflow-hidden rounded-2xl border-2 border-slate-200">
                <h3 className="bg-brand-50 px-3 py-2 font-semibold">{f.title} <LevelBadge level={f.level} /></h3>
                <dl className="divide-y-2 divide-slate-100">
                  {f.rows.map((r, i) => (
                    <div key={i} className="grid gap-x-3 px-3 py-2 sm:grid-cols-[6.5rem_1fr]">
                      <dt className="text-sm font-semibold text-slate-600">{r.kind}</dt>
                      <dd><p className="font-semibold text-brand-800">{r.pattern}</p><p className="italic text-slate-700">{r.example}</p></dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </Part>

          <Part n={3}>
            {lesson.usages.map((u) => (
              <div key={u.title} className="space-y-2 rounded-2xl border-2 border-slate-200 p-3">
                <h3 className="font-semibold"><LevelBadge level={u.level} /> {u.title}</h3>
                <p className="text-slate-700">{u.explanation}</p>
                <ul className="space-y-2">
                  {u.examples.map((e) => (
                    <li key={e.en} className="flex items-start justify-between gap-2 rounded-2xl bg-brand-50 p-3">
                      <div>
                        <p className="font-medium">{e.en}</p>
                        <p className="text-sm text-slate-600">{e.vi}</p>
                        <RegisterBadge register={e.register} />
                      </div>
                      <AudioButton text={e.en} accent="AmE" label="" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Part>

          <Part n={4}>
            <ul className="space-y-2">
              {lesson.exceptions.map((e) => (
                <li key={e.title} className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-3 text-amber-950">
                  <p className="font-semibold"><LevelBadge level={e.level} /> {e.title} {e.examTrap && <span className="chip bg-rose-100 px-2 py-0.5 text-xs text-rose-800">Bẫy đề thi</span>}</p>
                  <p>{e.detail}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part n={5}>
            {lesson.contrasts.map((c) => (
              <div key={c.a.label + c.b.label} className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  {[c.a, c.b].map((s, i) => (
                    <div key={s.label} className={`rounded-2xl p-3 ${i ? "bg-peach" : "bg-sky"}`}>
                      <p className="font-bold">{s.label}</p>
                      <p className="text-sm text-slate-700">{s.meaning}</p>
                      <p className="mt-1 italic">{s.example}</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-700">👉 {c.takeaway}</p>
              </div>
            ))}
          </Part>

          <Part n={6}>
            <ul className="space-y-2">{lesson.tips.map((t) => <li key={t} className="rounded-2xl bg-lemon p-3 font-medium text-amber-950">{t}</li>)}</ul>
          </Part>

          <Part n={7}>
            <ul className="space-y-3">
              {lesson.vietlishWarnings.map((v) => (
                <li key={v.wrong} className="space-y-1.5 rounded-2xl border-2 border-slate-200 p-3">
                  <p className="text-rose-700"><strong>❌ Common mistake:</strong> <s>{v.wrong}</s></p>
                  <p className="text-emerald-700"><strong>✅ Correct:</strong> {v.correct}</p>
                  <p className="text-sm text-slate-700">{v.why}</p>
                  {v.vietlish && <p className="rounded-xl bg-rosy px-3 py-2 text-sm text-rose-900"><strong>⚠ Vietlish:</strong> {v.vietlish}</p>}
                </li>
              ))}
            </ul>
          </Part>

          <Part n={8}><QuickCheck lesson={lesson} onSaved={put} /></Part>

          <ReviewNote id={lesson.id} review={grammarReviews[lesson.id]} />

          <section className="card space-y-3 bg-lilac">
            <button type="button" className="btn-primary w-full sm:w-auto" onClick={askTutor}>💬 Hỏi trợ lý sâu hơn về bài này</button>
            <div>
              <h2 className="font-semibold">Chủ điểm liên quan</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {lesson.relatedIds.map((id) => {
                  const t = getGrammarTopic(id);
                  if (!t) return null;
                  return (
                    <li key={id}>
                      {getGrammarLesson(id) ? <Link href={`/grammar/${t.slug}`} className="chip border-2 border-brand-200 bg-white text-brand-700 hover:bg-brand-50">{t.title_vi}</Link> : <span className="chip border-2 border-dashed border-slate-200 text-slate-600">{t.title_vi} · Sắp có</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
            <Link href={`/grammar/cheat-sheets/${tier.slug}`} className="inline-block text-sm font-semibold text-brand-700 underline">📋 Cheat sheet tầng {tier.label}</Link>
          </section>
        </div>
        <TutorPane
          lessonId={null}
          grammarId={lesson.id}
          hasRoleplay={false}
          roleplayGoal={null}
          stage={stageOfGrammarLevel(lesson.level)}
          greeting={`Bạn đang học bài “${lesson.title_vi}”. Hãy hỏi về bài, hoặc viết một câu tiếng Anh dùng cấu trúc này để mình xem.`}
          suggestions={GRAMMAR_SUGGESTIONS}
          open={tutorOpen}
          onOpenChange={setTutorOpen}
        />
      </div>
    </div>
  );
}
