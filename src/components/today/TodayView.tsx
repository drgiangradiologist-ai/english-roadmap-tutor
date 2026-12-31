"use client";
import Link from "next/link";
import { useState } from "react";
import { grammarTopics } from "@/content/grammar/topics";
import { pronLessons, pronTopics } from "@/content/pronunciation";
import { vocabB2 } from "@/content/vocab-b2";
import { SKILL_LABEL, SKILLS } from "@/lib/curriculum/types";
import { stats, toDay } from "@/lib/flashcards/srs";
import { statusOf } from "@/lib/pronunciation/storage";
import { SESSION_SIZE, type StudyItem } from "@/lib/srs/queue";
import { pickGrammar, pickPronunciation, type Pick, type TaskId } from "@/lib/today/plan";
import { StudyRun } from "../study/StudyRun";
import { useStudy } from "../study/useStudy";
import { LoadError, ProgressBar, SaveWarning, Skeleton } from "../ui";

const WHY: Record<Pick<unknown>["why"], string> = { again: "Đang học dở, làm tiếp cho chắc", new: "Bài mới kế tiếp", refresh: "Đã nắm, xem lại để khỏi quên" };

interface Task {
  id: TaskId;
  icon: string;
  name: string;
  title: string;
  detail: string;
  done: boolean;
  /** Where the task is done. The review has none: it starts on this page. */
  href?: string;
}

/** The first page of the day: what to do, in order, with one button that starts the next step. */
export function TodayView() {
  const { flashcards, pronunciation, overview, queue } = useStudy();
  const [run, setRun] = useState<StudyItem[] | null>(null);
  const f = flashcards.state;
  const p = pronunciation.state;

  if (run) return <StudyRun title="Ôn tập hôm nay" items={run} onExit={() => { setRun(null); void overview.reload(); }} />;
  if (!queue || !f || !p) return <Skeleton />;

  const now = new Date();
  const today = toDay(now);
  const { data } = overview;
  const level = data?.profile?.level ?? null;
  const cards = [...queue.due, ...queue.fresh];
  const hasCards = cards.length > 0 || Object.keys(f.progress).length > 0 || Object.keys(p.cards).length > 0 || !!data?.cards.length;
  const grammar = pickGrammar(grammarTopics, data?.grammar ?? [], level, today);
  const pron = pickPronunciation(pronTopics, p.lessons, level, today);
  const next = data?.roadmap?.next;

  const tasks: Task[] = [
    hasCards
      ? {
          id: "review",
          icon: "🔁",
          name: "Ôn thẻ",
          title: cards.length ? `${cards.length} thẻ đang chờ` : "Hết thẻ của hôm nay",
          detail: cards.length ? `${queue.due.length} thẻ đến hạn, ${queue.fresh.length} từ mới${cards.length > SESSION_SIZE ? `. Mỗi lượt ${SESSION_SIZE} thẻ, nghỉ lúc nào cũng được` : ""}.` : "Thẻ kế tiếp sẽ tự hiện khi đến ngày.",
          done: cards.length === 0,
        }
      : { id: "review", icon: "🃏", name: "Từ vựng", title: "Chưa có thẻ nào để ôn", detail: "Thẻ xuất hiện khi bạn học một bài trong Lộ trình hoặc mở bộ từ B2.", done: false, href: "/vocabulary" },
    ...(grammar.pick ? [{ id: "grammar" as const, icon: "🧩", name: "Ngữ pháp", title: grammar.pick.topic.title_vi, detail: `${WHY[grammar.pick.why]} · ${grammar.pick.topic.level}`, done: grammar.done, href: `/grammar/${grammar.pick.topic.slug}` }] : []),
    ...(pron.pick ? [{ id: "pronunciation" as const, icon: "👄", name: "Phát âm và nghe", title: pron.pick.topic.title_vi, detail: `${WHY[pron.pick.why]} · ${pron.pick.topic.level}`, done: pron.done, href: `/pronunciation/${pron.pick.topic.slug}` }] : []),
    ...(next ? [{ id: "roadmap" as const, icon: "🗺️", name: "Lộ trình", title: next.title, detail: `${next.state === "in_progress" ? "Đang học dở" : "Bài kế tiếp"} · khoảng ${next.est_minutes} phút`, done: data!.roadmap!.completed_at.some((d) => toDay(new Date(d)) === today), href: `/lesson/${next.id}` }] : []),
  ];
  const step = tasks.find((t) => !t.done);
  const words = stats(vocabB2, f.progress, today);
  const masteredGrammar = data?.grammar.filter((r) => r.status === "mastered").length ?? 0;
  const masteredPron = pronLessons.filter((l) => statusOf(p.lessons[l.id]) === "mastered").length;
  const start = (t: Task, label: string, cls: string) =>
    t.href ? <Link href={t.href} className={cls}>{label}</Link> : <button type="button" className={cls} disabled={!cards.length} onClick={() => setRun(cards)}>{label}</button>;

  return (
    <div className="space-y-6">
      <section className="card space-y-4">
        <div>
          <p className="text-sm text-slate-600 first-letter:uppercase">{now.toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long" })}{level && ` · Trình độ ${level}`}</p>
          <h1 className="text-3xl font-extrabold">{step ? `Còn ${tasks.filter((t) => !t.done).length} việc cho hôm nay` : "Bạn đã xong phần hôm nay 🎉"}</h1>
        </div>
        <SaveWarning show={flashcards.saveFailed || pronunciation.saveFailed} />
        {overview.error && <LoadError message={`Chưa tải được tiến độ bài học. ${overview.error}`} onRetry={() => void overview.reload()} />}
        {step ? (
          <div className="flex flex-wrap items-center gap-3">
            {start(step, "Học tiếp ngay", "btn-primary min-h-14 px-8 text-lg")}
            <p className="text-slate-700">{step.name}: <strong>{step.title}</strong></p>
          </div>
        ) : (
          <Link href="/practice" className="btn-primary">Luyện thêm vài câu tổng hợp</Link>
        )}
      </section>

      <section aria-labelledby="today-tasks" className="space-y-3">
        <h2 id="today-tasks" className="text-xl font-bold">Việc hôm nay</h2>
        <ol className="space-y-3">
          {tasks.map((t) => (
            <li key={t.id} className={`card flex flex-wrap items-center gap-x-4 gap-y-3 p-4 ${t.done ? "bg-mint" : ""}`}>
              <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-2xl">{t.done ? "✅" : t.icon}</span>
              <div className="min-w-0 flex-1 basis-52">
                <p className="text-sm font-semibold text-brand-700">{t.name}{t.done && " · đã xong"}</p>
                <h3 className="font-bold">{t.done && t.id !== "review" ? `Học thêm: ${t.title}` : t.title}</h3>
                <p className="text-sm text-slate-600">{t.detail}</p>
              </div>
              {(!t.done || t.href) && start(t, t.href ? "Mở bài" : "Ôn ngay", "btn-ghost")}
            </li>
          ))}
        </ol>
        {data && !data.profile && (
          <div className="card flex flex-wrap items-center justify-between gap-3 bg-sky p-4">
            <p className="min-w-0 flex-1 basis-60 text-sm text-slate-800">Làm bài xếp lớp để có Lộ trình riêng và để phần Hôm nay chọn bài đúng trình độ của bạn.</p>
            <Link href="/onboarding" className="btn-ghost">Làm bài xếp lớp</Link>
          </div>
        )}
      </section>

      <section aria-labelledby="today-progress" className="card space-y-4">
        <h2 id="today-progress" className="text-xl font-bold">Tiến độ</h2>
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <ProgressBar label="Từ vựng B2" value={words.known / words.total} text={`${words.known}/${words.total} từ`} />
          <ProgressBar label="Ngữ pháp" value={masteredGrammar / grammarTopics.length} text={`${masteredGrammar}/${grammarTopics.length} bài`} />
          <ProgressBar label="Phát âm" value={masteredPron / pronLessons.length} text={`${masteredPron}/${pronLessons.length} bài`} />
          {data?.roadmap && <ProgressBar label="Lộ trình" value={data.roadmap.done / data.roadmap.total} text={`${data.roadmap.done}/${data.roadmap.total} bài`} />}
          {data?.profile && SKILLS.map((s) => <ProgressBar key={s} label={SKILL_LABEL[s]} value={(data.profile!.skill_mastery?.[s] ?? 0) / 100} text={`${data.profile!.skill_mastery?.[s] ?? 0}%`} />)}
        </div>
      </section>
    </div>
  );
}
