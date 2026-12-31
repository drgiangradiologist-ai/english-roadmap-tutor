"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getGrammarTopic } from "@/content/grammar/topics";
import type { GrammarLesson } from "@/lib/grammar/types";
import { LevelBadge } from "../grammar/badges";

/** The rule in short, over the card, so the learner does not lose their place. The lessons are only downloaded when the first one is opened. */
export function RuleSheet({ topicId, onClose }: { topicId: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [lesson, setLesson] = useState<GrammarLesson | null | "failed">(null);
  const topic = getGrammarTopic(topicId);

  useEffect(() => {
    dialog.current?.showModal();
    let live = true;
    import("@/content/grammar").then(
      (m) => live && setLesson(m.getGrammarLesson(topicId) ?? "failed"),
      () => live && setLesson("failed"),
    );
    return () => {
      live = false;
    };
  }, [topicId]);

  const mistake = lesson && lesson !== "failed" ? lesson.vietlishWarnings[0] : null;
  return (
    // A click on the backdrop lands on the dialog itself.
    <dialog ref={dialog} aria-labelledby="rule-title" onClose={onClose} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto w-[min(34rem,calc(100vw-2rem))] rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-900/40">
      <div className="max-h-[80dvh] space-y-3 overflow-y-auto p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 id="rule-title" className="text-xl font-bold">{topic?.title_vi} {topic && <LevelBadge level={topic.level} />}</h2>
          <button type="button" aria-label="Đóng" onClick={() => dialog.current?.close()} className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-slate-200 text-lg hover:bg-brand-50">✕</button>
        </div>
        <p className="text-slate-700">{topic?.summary}</p>
        {lesson === null && <p role="status" className="text-slate-600">Đang mở quy tắc…</p>}
        {lesson === "failed" && <p role="alert" className="text-rose-700">Chưa tải được quy tắc. Kiểm tra mạng rồi thử lại.</p>}
        {lesson && lesson !== "failed" && (
          <dl className="divide-y-2 divide-slate-100 rounded-2xl border-2 border-slate-200">
            {lesson.forms[0].rows.map((r, i) => (
              <div key={i} className="px-3 py-2">
                <dt className="text-sm font-semibold text-slate-600">{r.kind}</dt>
                <dd><p className="font-semibold text-brand-800">{r.pattern}</p><p lang="en" className="italic text-slate-700">{r.example}</p></dd>
              </div>
            ))}
          </dl>
        )}
        {mistake && (
          <div className="rounded-2xl bg-rosy px-3 py-2 text-sm text-rose-900">
            <p><strong>Người Việt hay sai:</strong> <s lang="en">{mistake.wrong}</s></p>
            <p><strong>Đúng:</strong> <span lang="en">{mistake.correct}</span></p>
          </div>
        )}
        {topic && <Link href={`/grammar/${topic.slug}`} className="btn-ghost w-full">Mở bài đầy đủ</Link>}
      </div>
    </dialog>
  );
}
