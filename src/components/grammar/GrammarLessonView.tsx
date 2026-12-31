"use client";
import Link from "next/link";
import { useState } from "react";
import { AudioButton } from "@/components/audio/AudioButton";
import { TutorPane } from "@/components/TutorPane";
import { getGrammarLesson, getGrammarTopic } from "@/content/grammar";
import { grammarReviews } from "@/content/grammar/sources";
import { vocabB2 } from "@/content/vocab-b2";
import type { VocabCard } from "@/lib/flashcards/types";
import { GRAMMAR_SUGGESTIONS, stageOfGrammarLevel } from "@/lib/grammar/tutor";
import { GRAMMAR_STATUSES, STATUS_LABEL, TIER_CONFIG, type GrammarLesson, type Register } from "@/lib/grammar/types";
import { b2Item, type StudyItem } from "@/lib/srs/queue";
import { StudyRun } from "../study/StudyRun";
import { LevelBadge, RegisterBadge } from "./badges";
import { MindMap } from "./MindMap";
import { QuickCheck } from "./QuickCheck";
import { ReviewNote } from "./ReviewNote";
import { Timeline } from "./Timeline";
import { useGrammarProgress } from "./useGrammarProgress";

/** The order of a lesson: meet it, understand it, recall it, use it. The part ids are in links people may have saved. */
const PHASES = [
  { id: "nhan-ra", title: "Nhận ra", icon: "👀" },
  { id: "hieu", title: "Hiểu", icon: "🧠" },
  { id: "nho-lai", title: "Nhớ lại", icon: "🎯" },
  { id: "dung", title: "Dùng", icon: "✍️" },
] as const;

function Phase({ id, children }: { id: (typeof PHASES)[number]["id"]; children: React.ReactNode }) {
  const n = PHASES.findIndex((p) => p.id === id);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36 space-y-4">
      <h2 id={`${id}-title`} className="pt-2 text-2xl font-extrabold"><span aria-hidden>{PHASES[n].icon}</span> {n + 1}. {PHASES[n].title}</h2>
      {children}
    </section>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="card scroll-mt-36 space-y-3">
      <h3 id={`${id}-title`} className="text-xl font-bold">{title}</h3>
      {children}
    </section>
  );
}

/** Flashcard sentences that use the structure, the ones that show it best first. */
function cardsUsing(id: string): VocabCard[] {
  return vocabB2.filter((c) => c.grammar.includes(id)).sort((a, b) => a.grammar.indexOf(id) - b.grammar.indexOf(id));
}

export function GrammarLessonView({ lessonId }: { lessonId: string }) {
  const lesson = getGrammarLesson(lessonId);
  return lesson ? <LessonBody lesson={lesson} /> : <p>Không tìm thấy bài ngữ pháp.</p>;
}

function Example({ e }: { e: { en: string; vi: string; register?: Register } }) {
  return (
    <li className="flex items-start justify-between gap-2 rounded-2xl bg-brand-50 p-3">
      <div>
        <p lang="en" className="font-medium">{e.en}</p>
        <p className="text-sm text-slate-600">{e.vi}</p>
        {e.register && <RegisterBadge register={e.register} />}
      </div>
      <AudioButton text={e.en} accent="AmE" label="" />
    </li>
  );
}

function LessonBody({ lesson }: { lesson: GrammarLesson }) {
  const { rows, state, put, setStatus, statusOf } = useGrammarProgress();
  const [tutorOpen, setTutorOpen] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const status = statusOf(lesson.id);
  const best = rows[lesson.id]?.best_score ?? null;
  const tier = TIER_CONFIG[lesson.tier];
  const [run, setRun] = useState<StudyItem[] | null>(null);
  const cards = cardsUsing(lesson.id);
  const seen = lesson.usages.slice(0, 3).map((u) => u.examples[0]);

  function askTutor() {
    setTutorOpen(true);
    // The drawer (phone) or side panel (desktop) is in the page after this render.
    requestAnimationFrame(() => document.getElementById("tutor-input")?.focus());
  }

  if (run) return <StudyRun title={`Thẻ từ dùng ${lesson.title_vi}`} items={run} onExit={() => setRun(null)} />;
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
          {PHASES.map((p, i) => <li key={p.id}><a href={`#${p.id}`} className="block whitespace-nowrap rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">{i + 1}. {p.title}</a></li>)}
        </ol>
      </nav>

      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 space-y-4">
          <Phase id="nhan-ra">
            <section className="card space-y-3">
              <p className="font-semibold">Đọc và nghe các câu này. Chỗ nào giống nhau?</p>
              <ul className="space-y-2">{seen.map((e) => <Example key={e.en} e={e} />)}</ul>
            </section>
            <Part id="tong-quan" title="Dùng để làm gì">
              <p className="text-lg">{lesson.bigPicture.purpose}</p>
              {lesson.bigPicture.diagram && <MindMap data={lesson.bigPicture.diagram} />}
              {lesson.timelines.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold">Trục thời gian</h4>
                  <div className="grid gap-3 xl:grid-cols-2">{lesson.timelines.map((t) => <Timeline key={t.title} data={t} />)}</div>
                </div>
              )}
            </Part>
          </Phase>

          <Phase id="hieu">
            <Part id="cong-thuc" title="Công thức">
              {lesson.forms.map((f) => (
                <div key={f.title} className="overflow-hidden rounded-2xl border-2 border-slate-200">
                  <h4 className="bg-brand-50 px-3 py-2 font-semibold">{f.title} <LevelBadge level={f.level} /></h4>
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

            <Part id="cach-dung" title="Cách dùng và ngữ cảnh">
              {lesson.usages.map((u) => (
                <div key={u.title} className="space-y-2 rounded-2xl border-2 border-slate-200 p-3">
                  <h4 className="font-semibold"><LevelBadge level={u.level} /> {u.title}</h4>
                  <p className="text-slate-700">{u.explanation}</p>
                  <ul className="space-y-2">
                    {u.examples.map((e) => <Example key={e.en} e={e} />)}
                  </ul>
                </div>
              ))}
            </Part>

            <Part id="luu-y" title="Lưu ý và ngoại lệ">
              <ul className="space-y-2">
                {lesson.exceptions.map((e) => (
                  <li key={e.title} className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-3 text-amber-950">
                    <p className="font-semibold"><LevelBadge level={e.level} /> {e.title} {e.examTrap && <span className="chip bg-rose-100 px-2 py-0.5 text-xs text-rose-800">Bẫy đề thi</span>}</p>
                    <p>{e.detail}</p>
                  </li>
                ))}
              </ul>
            </Part>

            <Part id="so-sanh" title="So sánh đối chiếu">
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

            <Part id="meo" title="Mẹo ghi nhớ">
              <ul className="space-y-2">{lesson.tips.map((t) => <li key={t} className="rounded-2xl bg-lemon p-3 font-medium text-amber-950">{t}</li>)}</ul>
            </Part>
          </Phase>

          <Phase id="nho-lai">
            <Part id="loi-sai" title="Bẫy của người Việt">
              <p className="text-sm text-slate-600">Tự sửa từng câu trong đầu, rồi bấm vào câu để so.</p>
              <ul className="space-y-3">
                {lesson.vietlishWarnings.map((v) => (
                  <li key={v.wrong}>
                    <details className="group rounded-2xl border-2 border-slate-200 p-3">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                        <span className="text-rose-700"><span aria-hidden>❌</span> <span lang="en">{v.wrong}</span></span>
                        <span className="shrink-0 text-sm font-semibold text-brand-700 group-open:hidden">Xem câu đúng</span>
                      </summary>
                      <div className="mt-2 space-y-1.5">
                        <p className="font-semibold text-emerald-700"><span aria-hidden>✅</span> <span lang="en">{v.correct}</span></p>
                        <p className="text-sm text-slate-700">{v.why}</p>
                        {v.vietlish && <p className="rounded-xl bg-rosy px-3 py-2 text-sm text-rose-900"><strong>Vì sao hay sai:</strong> {v.vietlish}</p>}
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </Part>

            <Part id="bai-tap" title="Quick Check"><QuickCheck lesson={lesson} onSaved={put} /></Part>
          </Phase>

          <Phase id="dung">
            <section className="card space-y-3 bg-lilac">
              <h3 className="text-xl font-bold">Viết câu của bạn</h3>
              <p className="text-slate-700">Viết hai câu có thật về bạn hoặc công việc của bạn, dùng cấu trúc vừa học. Trợ lý sẽ chỉ ra chỗ cần sửa.</p>
              <button type="button" className="btn-primary w-full sm:w-auto" onClick={askTutor}>💬 Viết và nhờ trợ lý xem</button>
            </section>
            {cards.length > 0 && (
              <section className="card space-y-3">
                <h3 className="text-xl font-bold">Gặp lại trong thẻ từ vựng</h3>
                <ul className="space-y-2">{cards.slice(0, 3).map((c) => <Example key={c.id} e={{ en: c.example, vi: c.example_vi }} />)}</ul>
                <button type="button" className="btn-ghost" onClick={() => setRun(cards.map(b2Item))}>🃏 Học {cards.length} thẻ dùng cấu trúc này</button>
              </section>
            )}
          </Phase>

          <ReviewNote id={lesson.id} review={grammarReviews[lesson.id]} />

          <section className="card space-y-3">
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
