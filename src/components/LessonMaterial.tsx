"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PART_LABEL, PASS_MARK, requiredParts, scorablePrompts, type LessonPart } from "@/lib/curriculum/lesson-parts";
import { alignWords, wordAccuracy } from "@/lib/curriculum/text-diff";
import type { Accent, LessonRow, VocabRow } from "@/lib/curriculum/types";
import { AudioButton, playTts } from "./AudioButton";
import { DiffView } from "./DiffView";
import { PronunciationDrill } from "./PronunciationDrill";
import { WritingCoach } from "./WritingCoach";

function IpaStatus({ source }: { source: string }) {
  if (source === "oxford") return <span className="chip mt-1 whitespace-nowrap bg-mint px-2 py-0.5 text-xs text-emerald-900" title="Đã đối chiếu Oxford Learner's Dictionaries">✓ Oxford</span>;
  if (source === "oxford-bre") return <span className="chip mt-1 whitespace-nowrap bg-lemon px-2 py-0.5 text-xs text-amber-950" title="BrE đã đối chiếu Oxford; AmE chưa đối chiếu">BrE ✓ · AmE chưa đối chiếu</span>;
  return <span className="chip mt-1 whitespace-nowrap bg-slate-100 px-2 py-0.5 text-xs text-slate-700" title="IPA chưa được đối chiếu với từ điển">IPA chưa kiểm chứng</span>;
}

function IpaLine({ v, accent }: { v: VocabRow; accent: Accent }) {
  if (!v.ipa_bre || !v.ipa_ame) return <span className="text-sm italic text-slate-600">Chưa có IPA (cụm từ: nghe mẫu bên cạnh)</span>;
  if (v.ipa_bre === v.ipa_ame) return <span className="flex flex-wrap items-center gap-x-2"><span className="ipa text-slate-700">{v.ipa_bre}</span><IpaStatus source={v.ipa_source} /></span>;
  const order: Accent[] = accent === "BrE" ? ["BrE", "AmE"] : ["AmE", "BrE"];
  return (
    <span className="space-x-2">
      {order.map((a) => (
        <span key={a} className="ipa text-slate-700">
          <span className="chip mr-1 bg-slate-100 text-slate-600">{a}</span>
          {a === "BrE" ? v.ipa_bre : v.ipa_ame}
        </span>
      ))}
      <IpaStatus source={v.ipa_source} />
    </span>
  );
}

export function LessonMaterial({ lesson, vocab, accent, alreadyCompleted, nextLessonId }: { lesson: LessonRow; vocab: VocabRow[]; accent: Accent; alreadyCompleted: boolean; nextLessonId: string | null }) {
  const c = lesson.content;
  const [showVi, setShowVi] = useState(false);
  // Listening lessons: listen first, the transcript is revealed on request.
  const [showText, setShowText] = useState(lesson.kind !== "listening");
  const [answers, setAnswers] = useState<(number | null)[]>(() => (c.comprehension ?? []).map(() => null));
  const [checked, setChecked] = useState(false);
  const [dictation, setDictation] = useState<string[]>(() => (c.dictation ?? []).map(() => ""));
  const [dictationChecked, setDictationChecked] = useState<boolean[]>(() => (c.dictation ?? []).map(() => false));
  const [listenAnswers, setListenAnswers] = useState<(number | null)[]>(() => (c.listen_choose ?? []).map(() => null));
  const [speakingScores, setSpeakingScores] = useState<Record<string, number>>({});
  const [micUnavailable, setMicUnavailable] = useState(false);
  const [speakingSkipped, setSpeakingSkipped] = useState(false);
  const [writingScore, setWritingScore] = useState<number | null>(null);
  const [completion, setCompletion] = useState<{ score: number | null; passed: boolean; skipped: LessonPart[] } | null>(null);

  const parts = useMemo(() => requiredParts(lesson), [lesson]);
  const scorable = useMemo(() => scorablePrompts(lesson), [lesson]);
  const done: Record<LessonPart, boolean> = {
    listen_choose: listenAnswers.every((a) => a !== null),
    comprehension: checked,
    dictation: dictationChecked.every(Boolean),
    speaking: speakingSkipped || scorable.every((p) => p in speakingScores),
    writing: writingScore !== null,
  };
  const missing = parts.filter((p) => !done[p]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void fetch("/api/progress", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "start", lessonId: lesson.id }) });
  }, [lesson.id]);

  async function complete() {
    setSaving(true);
    setError(null);
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: "complete",
        lessonId: lesson.id,
        listen_choose_answers: c.listen_choose ? listenAnswers : undefined,
        comprehension_answers: checked ? answers : undefined,
        dictation: c.dictation ? dictation : undefined,
        writing_score: writingScore ?? undefined,
        speaking_scores: scorable.length ? scorable.map((p) => speakingScores[p] ?? null) : undefined,
        speaking_skipped: speakingSkipped || undefined,
      }),
    });
    const json = await res.json();
    setSaving(false);
    if (!res.ok) setError(json.message ?? "Không lưu được tiến độ.");
    else setCompletion({ score: json.score, passed: json.passed, skipped: json.skipped ?? [] });
  }

  return (
    <div className="space-y-4">
      {c.input && (
        <section className="card space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold">Input</h3>
            <div className="flex gap-1">
              <AudioButton text={c.input.text.replace(/‿/g, " ").replace(/\n/g, " ")} accent={accent} label="Nghe" />
              <AudioButton text={c.input.text.replace(/‿/g, " ").replace(/\n/g, " ")} accent={accent} speed={0.75} label="0.75×" />
            </div>
          </div>
          {showText ? (
            <p className="whitespace-pre-wrap leading-7">{c.input.text}</p>
          ) : (
            <div className="rounded-2xl bg-sky p-4 text-sky-950">
              <p>🎧 Bài nghe: bấm <strong>Nghe</strong> (nghe 2–3 lần), trả lời câu hỏi rồi mới xem lời thoại.</p>
              <button className="mt-2 text-sm font-semibold underline" onClick={() => setShowText(true)}>Hiện lời thoại</button>
            </div>
          )}
          {c.input.context && <p className="text-sm text-slate-600">💡 {c.input.context}</p>}
          {c.input.translation_vi && (
            <button className="text-sm text-brand-600 underline" onClick={() => setShowVi((s) => !s)}>{showVi ? "Ẩn bản dịch" : "Xem bản dịch (sau khi đã thử hiểu)"}</button>
          )}
          {showVi && showText && <p className="text-sm text-slate-600">{c.input.translation_vi}</p>}
        </section>
      )}

      {vocab.length > 0 && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Từ vựng</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {vocab.map((v) => (
              <li key={v.id} className="rounded-2xl border border-slate-200 p-3 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{v.headword} <span className="text-sm font-normal text-slate-600">{v.pos}</span>{v.domain && <span className="chip ml-1 bg-rosy px-2 py-0.5 text-xs text-rose-800">{v.domain === "medical" ? "Y khoa" : v.domain}</span>}</p>
                    <IpaLine v={v} accent={accent} />
                  </div>
                  <div className="flex gap-1">
                    <AudioButton text={v.headword} accent="AmE" />
                    <AudioButton text={v.headword} accent="BrE" />
                  </div>
                </div>
                <p className="mt-1 text-slate-700">{v.meaning_vi}</p>
                {v.collocation && <p className="mt-1 text-sm text-brand-800">🔗 {v.collocation}</p>}
                <p className="mt-1 italic">“{v.example_en}” <button className="text-sm not-italic text-brand-600" onClick={() => playTts(v.example_en, accent)}>🔊</button></p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {c.ipa_chart && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Bảng âm ({c.ipa_chart.length} âm)</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {c.ipa_chart.map((s) => (
              <li key={s.symbol} className={`rounded-2xl p-3 ${s.group === "consonant" ? "bg-sky" : s.group === "diphthong" ? "bg-peach" : s.group === "long_vowel" ? "bg-lilac" : "bg-mint"}`}>
                <div className="flex items-center gap-3">
                  <span className="ipa w-14 text-center text-3xl font-bold text-brand-800">/{s.symbol}/</span>
                  <div className="flex-1">
                    <p><strong>{s.example}</strong> <span className="ipa text-slate-700">{s.example_ipa}</span></p>
                    <p className="text-sm text-slate-700">{s.tip_vi}</p>
                    {s.ame && <p className="text-sm text-sky-900">🇺🇸 {s.ame}</p>}
                  </div>
                  <AudioButton text={s.example} accent={accent} label="" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {c.minimal_pairs && (
        <section className="card space-y-2">
          <h3 className="font-semibold">Cặp âm dễ nhầm</h3>
          {c.minimal_pairs.map((p, i) => (
            <div key={i} className="flex flex-wrap items-center gap-3 rounded-2xl bg-brand-50/60 p-2 text-sm">
              <span><strong>{p.a}</strong> <span className="ipa">{p.ipa_a}</span> <AudioButton text={p.a} accent={accent} label="" /></span>
              <span>vs</span>
              <span><strong>{p.b}</strong> <span className="ipa">{p.ipa_b}</span> <AudioButton text={p.b} accent={accent} label="" /></span>
              <span className="w-full text-slate-600">{p.tip_vi}</span>
            </div>
          ))}
        </section>
      )}

      {c.grammar_points && (
        <section className="card space-y-2">
          <h3 className="font-semibold">Ngữ pháp trọng tâm</h3>
          {c.grammar_points.map((g, i) => (
            <div key={i} className="text-sm">
              <p className="font-medium">{g.rule}</p>
              <p className="text-slate-600">{g.explanation_vi}</p>
              <ul className="ml-4 list-disc text-slate-700">{g.examples.map((e, j) => <li key={j}>{e}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      {c.accent_notes && (
        <section className="rounded-2xl border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
          <p className="font-medium">Khác biệt Anh–Anh / Anh–Mỹ</p>
          <ul className="ml-4 list-disc">{c.accent_notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
        </section>
      )}

      {c.listen_choose && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Nghe rồi chọn từ bạn nghe được</h3>
          <p className="text-sm text-slate-600">Bấm 🔊 để nghe (nghe lại bao nhiêu lần cũng được), rồi chọn từ đúng.</p>
          {c.listen_choose.map((q, i) => {
            const picked = listenAnswers[i];
            return (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <span className="w-6 font-semibold text-slate-600">{i + 1}.</span>
                <AudioButton text={q.audio_text} accent={accent} label="Nghe" />
                <div className="flex flex-wrap gap-2">
                {q.options.map((o, j) => {
                  const style = picked === null ? "border-slate-200 hover:border-brand-400" : j === q.answer_index ? "border-emerald-500 bg-emerald-50" : picked === j ? "border-rose-400 bg-rose-50" : "border-slate-200 opacity-60";
                  return (
                    <button key={j} disabled={picked !== null} onClick={() => setListenAnswers((a) => a.map((x, k) => (k === i ? j : x)))} className={`rounded-2xl border-2 px-4 py-2 font-medium ${style}`}>
                      {o}{picked !== null && q.ipa?.[j] && <span className="ipa ml-1 text-sm text-slate-600">{q.ipa[j]}</span>}
                    </button>
                  );
                })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {c.comprehension && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Kiểm tra hiểu nhanh</h3>
          {c.comprehension.map((q, i) => (
            <div key={i} className="space-y-1 text-sm">
              <p className="font-medium">{i + 1}. {q.question}</p>
              <div className="flex flex-wrap gap-2">
                {q.options.map((o, j) => {
                  const selected = answers[i] === j;
                  const style = checked ? (j === q.answer_index ? "border-green-500 bg-green-50" : selected ? "border-red-400 bg-red-50" : "border-slate-200") : selected ? "border-brand-500 bg-brand-50" : "border-slate-200";
                  return (
                    <button key={j} disabled={checked} onClick={() => setAnswers((a) => a.map((x, k) => (k === i ? j : x)))} className={`rounded-xl border px-3 py-1 ${style}`}>{o}</button>
                  );
                })}
              </div>
            </div>
          ))}
          {!checked && <button className="btn-ghost" disabled={answers.some((a) => a === null)} onClick={() => setChecked(true)}>Kiểm tra</button>}
        </section>
      )}

      {c.dictation && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Nghe chép chính tả</h3>
          {c.dictation.map((sentence, i) => (
            <div key={i} className="space-y-1">
              <div className="flex items-center gap-2">
                <AudioButton text={sentence} accent={accent} label={`Câu ${i + 1}`} />
                <AudioButton text={sentence} accent={accent} speed={0.75} label="chậm" />
              </div>
              <input className="input" value={dictation[i]} disabled={dictationChecked[i]} onChange={(e) => setDictation((d) => d.map((x, k) => (k === i ? e.target.value : x)))} placeholder="Gõ lại câu bạn nghe được…" />
              {dictationChecked[i] ? (
                <div className="text-sm">
                  <DiffView diff={alignWords(sentence, dictation[i])} />
                  <p className="text-slate-600">Chính xác {Math.round(wordAccuracy(sentence, dictation[i]) * 100)}% · Đáp án: {sentence}</p>
                </div>
              ) : (
                <button className="text-sm text-brand-600 underline" disabled={!dictation[i].trim()} onClick={() => setDictationChecked((d) => d.map((x, k) => (k === i ? true : x)))}>Kiểm tra</button>
              )}
            </div>
          ))}
        </section>
      )}

      {c.speaking_prompts && (
        <section className="card space-y-3">
          <h3 className="font-semibold">Luyện nói & shadowing</h3>
          {c.speaking_prompts.map((p, i) => (
            <PronunciationDrill key={i} target={p} lessonId={lesson.id} accent={accent} compact onScore={(s) => setSpeakingScores((x) => ({ ...x, [p]: s }))} onMicUnavailable={() => setMicUnavailable(true)} />
          ))}
          {scorable.length > 0 && (micUnavailable || speakingSkipped) && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              {speakingSkipped ? (
                <p>⏭ Đã bỏ qua phần luyện nói vì không dùng được micro. Phần này <strong>không được tính điểm</strong> và sẽ được ghi là &quot;bỏ qua&quot;.</p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p>Thiết bị này không dùng được micro hoặc nhận diện giọng nói.</p>
                  <button className="btn-ghost" onClick={() => setSpeakingSkipped(true)}>Bỏ qua phần nói</button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {c.writing_task && <WritingCoach lessonId={lesson.id} task={c.writing_task} onScore={setWritingScore} />}

      <section className="card space-y-3">
        {completion ? (
          completion.passed ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p>🎉 Hoàn thành!{completion.score !== null ? <> Điểm bài: <strong>{Math.round(completion.score * 100)}%</strong></> : " (không có phần nào được chấm điểm)"}{completion.skipped.length > 0 && <> · Đã bỏ qua: {completion.skipped.map((p) => PART_LABEL[p]).join(", ")}</>}</p>
              <div className="flex gap-2">
                <Link href="/review?quick=1" className="btn-ghost">Ôn tập nhanh</Link>
                {nextLessonId ? <Link href={`/lesson/${nextLessonId}`} className="btn-primary">Bài tiếp theo</Link> : <Link href="/roadmap" className="btn-primary">Về lộ trình</Link>}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p>Điểm lần này: <strong>{Math.round((completion.score ?? 0) * 100)}%</strong>. Cần đạt từ {Math.round(PASS_MARK * 100)}% để tính là hoàn thành{alreadyCompleted ? " (bài vẫn giữ trạng thái đã hoàn thành từ lần trước)" : ""}.</p>
              <p className="text-sm text-slate-600">Điểm cao nhất đã được lưu. Xem lại phần sai ở trên rồi tải lại trang để làm lại.</p>
            </div>
          )
        ) : (
          <>
            <div>
              <p className="font-semibold">Các phần cần làm để hoàn thành bài</p>
              <ul className="mt-1 space-y-1 text-sm">
                {parts.map((p) => (
                  <li key={p} className={done[p] ? "text-emerald-700" : "text-slate-600"}>
                    {done[p] ? "✅" : "⬜"} {PART_LABEL[p]}{p === "speaking" && speakingSkipped && " (bỏ qua – không có micro)"}
                  </li>
                ))}
                {parts.length === 0 && <li className="text-slate-600">Bài này chỉ có phần đọc/nghe tham khảo.</li>}
              </ul>
              <p className="mt-1 text-sm text-slate-600">Đạt từ {Math.round(PASS_MARK * 100)}% mới được tính là hoàn thành.</p>
            </div>
            <button className="btn-primary w-full sm:w-auto" disabled={saving || missing.length > 0} onClick={complete}>
              {saving ? "Đang lưu…" : missing.length > 0 ? `Còn ${missing.length} phần chưa làm` : alreadyCompleted ? "Nộp lại để cải thiện điểm" : "Hoàn thành bài"}
            </button>
          </>
        )}
        {error && <p className="w-full text-sm text-rose-700">{error}</p>}
      </section>
    </div>
  );
}
