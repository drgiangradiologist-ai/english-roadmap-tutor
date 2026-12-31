"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PRON_FOCUS } from "@/content/links";
import { getPronLesson, getPronTopic, pronLessons, sounds } from "@/content/pronunciation";
import { toDay } from "@/lib/flashcards/srs";
import { EMPTY_RECORD, statusOf, type PronunciationState } from "@/lib/pronunciation/storage";
import type { PronLesson, PronTopic } from "@/lib/pronunciation/types";
import { pronItem, type StudyItem } from "@/lib/srs/queue";
import { useSpeech } from "../audio/useSpeech";
import { LevelBadge } from "../grammar/badges";
import { usePronunciation } from "../StoresProvider";
import { StudyRun } from "../study/StudyRun";
import { SaveWarning, Skeleton } from "../ui";
import { DrillList } from "./DrillList";
import { ExampleCard } from "./ExampleCard";
import { MinimalPairBox } from "./MinimalPairBox";
import { PronStatusBadge } from "./PronStatusBadge";
import { PronToolbar } from "./PronToolbar";
import { SelfCheck } from "./SelfCheck";
import { ShadowingPanel } from "./ShadowingPanel";
import { SoundChart, SoundDetail } from "./SoundChart";

function Part({ id, icon, title, children }: { id: string; icon: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="card scroll-mt-36 space-y-3">
      <h2 id={`${id}-title`} className="text-xl font-bold"><span aria-hidden>{icon}</span> {title}</h2>
      {children}
    </section>
  );
}

export function PronLessonView({ lessonId }: { lessonId: string }) {
  const lesson = getPronLesson(lessonId);
  const topic = getPronTopic(lessonId);
  const progress = usePronunciation();
  if (!lesson || !topic) return <p>Không tìm thấy bài phát âm.</p>;
  if (!progress.state) return <Skeleton />;
  return <LessonBody lesson={lesson} topic={topic} {...progress} state={progress.state} />;
}

type BodyProps = { lesson: PronLesson; topic: PronTopic; state: PronunciationState } & Omit<ReturnType<typeof usePronunciation>, "state">;

function LessonBody({ lesson, topic, state, saveFailed, setSettings, patchLesson }: BodyProps) {
  const [deck, setDeck] = useState<StudyItem[] | null>(null);
  // The lesson is drawn after the saved progress is read, too late for the browser to find the #part in the address.
  useEffect(() => { document.getElementById(window.location.hash.slice(1))?.scrollIntoView(); }, []);
  const { settings } = state;
  const { layers } = settings;
  const { speak, stop, supported, missingVoice } = useSpeech(settings.accent, settings.rate);
  const say = (text: string) => speak(text);
  const record = state.lessons[lesson.id] ?? EMPTY_RECORD;
  const focus = PRON_FOCUS.find((g) => (g.topics as readonly string[]).includes(topic.id));
  const lessonSounds = lesson.sounds === "all" ? [] : lesson.sounds.map((x) => sounds.find((s) => s.symbol === x)!);
  const next = pronLessons[pronLessons.indexOf(lesson) + 1];
  const nextTopic = next && getPronTopic(next.id);

  if (deck) return <StudyRun title={topic.title_vi} items={deck} onExit={() => setDeck(null)} />;

  const parts = [
    { id: "quy-tac", label: "Quy tắc" },
    ...(lesson.sounds.length ? [{ id: "khau-hinh", label: "Khẩu hình" }] : []),
    { id: "vi-du", label: "Ví dụ" },
    ...(lesson.minimal_pairs.length ? [{ id: "cap-toi-thieu", label: "So sánh cặp" }] : []),
    { id: "shadowing", label: "Shadowing" },
    { id: "bai-tap", label: "Bài tập" },
    { id: "tu-danh-gia", label: "Tự đánh giá" },
  ];
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Link href="/pronunciation" className="text-sm text-slate-600 hover:underline">← Phát âm · {focus?.title}</Link>
        <h1 className="text-3xl font-extrabold">{topic.title_vi} <LevelBadge level={topic.level} /></h1>
        <p className="font-semibold text-brand-700">{topic.title} <PronStatusBadge status={statusOf(state.lessons[lesson.id])} /></p>
        <p className="text-lg">{lesson.intro_vi}</p>
        <p className="text-slate-700"><strong>Mục tiêu:</strong> {topic.outcome}</p>
        <p className="rounded-2xl bg-rosy px-3 py-2 text-rose-900"><strong>Người Việt hay sai:</strong> {topic.priority_error}</p>
      </div>
      <SaveWarning show={saveFailed} />
      <PronToolbar settings={settings} onChange={setSettings} />
      {!supported && <p className="text-sm text-amber-800">Trình duyệt này không đọc được âm thanh. Hãy dùng Chrome, Edge hoặc Safari để nghe mẫu.</p>}
      {missingVoice && <p className="text-sm text-amber-800">Máy chưa cài giọng {settings.accent === "AmE" ? "Mỹ" : "Anh"}, nên giọng nghe được có thể khác phiên âm.</p>}

      <nav aria-label="Các phần của bài" className="sticky top-[65px] z-20 -mx-4 overflow-x-auto border-b border-brand-100 bg-white/95 px-4 py-2 backdrop-blur-md">
        <ol className="flex gap-2">{parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="block whitespace-nowrap rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 hover:bg-brand-100">{p.label}</a></li>)}</ol>
      </nav>

      <Part id="quy-tac" icon="📐" title="Quy tắc chính">
        <dl className="grid gap-3 md:grid-cols-2">{lesson.rules.map((r) => <div key={r.title} className="rounded-2xl border-2 border-slate-200 p-3"><dt className="font-semibold">{r.title}</dt><dd className="text-slate-700">{r.detail_vi}</dd></div>)}</dl>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-sky p-3"><h3 className="font-semibold">🎤 Đọc rõ</h3><p className="text-slate-800">{lesson.registers.clear_vi}</p></div>
          <div className="rounded-2xl bg-peach p-3"><h3 className="font-semibold">💬 Nói tự nhiên</h3><p className="text-slate-800">{lesson.registers.natural_vi}</p></div>
        </div>
      </Part>

      {lesson.sounds.length > 0 && (
        <Part id="khau-hinh" icon="👄" title={lesson.sounds === "all" ? "Bảng âm" : "Khẩu hình"}>
          {lesson.sounds === "all" ? <SoundChart layers={layers} onSpeak={say} canSpeak={supported} /> : lessonSounds.map((s) => <SoundDetail key={s.symbol} sound={s} layers={layers} onSpeak={say} canSpeak={supported} />)}
        </Part>
      )}

      <Part id="vi-du" icon="📝" title="Ví dụ">
        <ul className="grid gap-3 md:grid-cols-2">{lesson.examples.map((e) => <li key={e.id}><ExampleCard example={e} layers={layers} onSpeak={say} canSpeak={supported} /></li>)}</ul>
        <button type="button" className="btn-ghost" onClick={() => { stop(); setDeck(lesson.examples.map(pronItem)); }}>🃏 Ôn {lesson.examples.length} ví dụ bằng thẻ lật</button>
      </Part>

      {lesson.minimal_pairs.length > 0 && (
        <Part id="cap-toi-thieu" icon="⚖️" title="So sánh cặp">
          <div className="grid gap-3 md:grid-cols-2">{lesson.minimal_pairs.map((p) => <MinimalPairBox key={p.id} pair={p} layers={layers} onSpeak={say} canSpeak={supported} />)}</div>
        </Part>
      )}

      <Part id="shadowing" icon="🗣️" title="Shadowing">
        <ShadowingPanel items={lesson.shadowing.map((id) => lesson.examples.find((e) => e.id === id)!)} layers={layers} rate={settings.rate} speak={speak} stop={stop} canSpeak={supported} />
      </Part>

      <Part id="bai-tap" icon="🎯" title="Bài tập">
        <DrillList drills={lesson.drills} onSpeak={say} canSpeak={supported} onScore={(score) => patchLesson(lesson.id, (r) => ({ ...r, best_score: Math.max(score, r.best_score ?? 0), practiced_on: toDay(new Date()) }))} />
        {record.best_score !== null && <p className="text-sm text-slate-600">Cao nhất: {Math.round(record.best_score * 100)}%</p>}
      </Part>

      <Part id="tu-danh-gia" icon="✅" title="Tự đánh giá">
        <SelfCheck items={lesson.self_check} record={record} onChange={(patch) => patchLesson(lesson.id, (r) => ({ ...r, ...patch }))} />
      </Part>

      <section className="card space-y-2 text-sm">
        <h2 className="font-semibold">Nguồn đối chiếu quy tắc</h2>
        <ul className="list-disc space-y-1 pl-5">{lesson.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="text-brand-700 underline">{s.title}</a></li>)}</ul>
        <p className="text-slate-600">Ví dụ, mẹo khẩu hình và dạng nói tự nhiên trong [ ] do Claude soạn, chưa có chuyên gia ngữ âm duyệt. Nhãn cạnh IPA cho biết từ điển đã so.</p>
      </section>
      {nextTopic && <Link href={`/pronunciation/${nextTopic.slug}`} className="btn-primary">Bài tiếp theo: {nextTopic.title_vi} →</Link>}
    </div>
  );
}
