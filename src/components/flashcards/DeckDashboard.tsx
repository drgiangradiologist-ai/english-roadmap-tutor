"use client";
import { useState } from "react";
import { FILTERS, dailyDeck, filterCards, isDue, newLeftToday, stats, toDay, type CardProgress, type Day, type Filter } from "@/lib/flashcards/srs";
import { PACES, type FlashcardState } from "@/lib/flashcards/storage";
import { GROUPS, GROUP_CONFIG, type GroupId, type Tone, type VocabCard } from "@/lib/flashcards/types";
import { Chip } from "../Chip";
import { Picture } from "./Picture";
import { Scenery } from "./Scenery";

const FILTER_LABEL: Record<Filter, string> = { all: "Tất cả", due: "Cần ôn hôm nay", known: "Đã thuộc", new: "Chưa học" };
const LIST_STEP = 60;

export interface DeckView {
  group: GroupId | null;
  filter: Filter;
  shuffled: boolean;
}

function GroupTab({ on, title, subtitle, icon, tone, s, onClick }: { on: boolean; title: string; subtitle: string; icon: string; tone: Tone; s: ReturnType<typeof stats>; onClick: () => void }) {
  return (
    <button type="button" data-tone={tone} aria-pressed={on} onClick={onClick} className={`tone-bg flex h-full w-full flex-col items-center gap-1 rounded-4xl border-4 p-3 text-center shadow-[0_6px_0_var(--toy-edge)] transition duration-150 hover:-translate-y-1 active:translate-y-1 active:shadow-[0_2px_0_var(--toy-edge)] ${on ? "tone-edge" : "border-transparent"}`}>
      <Picture emoji={icon} className="h-16 w-16 sm:h-20 sm:w-20" textClass="text-5xl" />
      <span className="leading-tight font-extrabold sm:text-lg">{title}</span>
      <span className="text-sm leading-tight text-slate-800">{subtitle}</span>
      <span className="mt-auto block h-3 w-full overflow-hidden rounded-full bg-white/80"><span className="tone-fill block h-full rounded-full transition-all duration-700" style={{ width: `${s.total ? (s.known / s.total) * 100 : 0}%` }} /></span>
      <span className="text-sm font-bold">{s.known}/{s.total} đã thuộc</span>
      <span className={`text-sm ${s.due ? "rounded-full bg-white px-2 font-bold" : ""}`}>{s.due} cần ôn hôm nay</span>
    </button>
  );
}

function StatusLabel({ p, today }: { p: CardProgress | undefined; today: Day }) {
  const chip = "chip whitespace-nowrap px-2 py-0.5 text-xs";
  if (!p) return <span className={`${chip} bg-slate-100 text-slate-700`}>Chưa học</span>;
  if (isDue(p, today)) return <span className={`${chip} bg-amber-100 text-amber-900`}>Ôn hôm nay</span>;
  const [, m, d] = p.nextReviewDate.split("-");
  return <span className={`${chip} bg-emerald-100 text-emerald-900`}>Ôn {d}/{m}</span>;
}

export interface DeckDashboardProps {
  cards: VocabCard[];
  state: FlashcardState;
  view: DeckView;
  onView: (v: DeckView) => void;
  onNewPerDay: (n: number) => void;
  onStart: (deck: VocabCard[], title: string) => void;
}

export function DeckDashboard({ cards, state, view, onView, onNewPerDay, onStart }: DeckDashboardProps) {
  const [limit, setLimit] = useState(LIST_STEP);
  const today = toDay(new Date());
  const { progress, settings } = state;
  const { group, filter } = view;
  const all = stats(cards, progress, today);
  const daily = dailyDeck(cards, progress, settings.newPerDay, today);
  const dailyDue = daily.filter((c) => progress[c.id]).length;
  const scope = group ? cards.filter((c) => c.group === group) : cards;
  const found = filterCards(scope, progress, filter, today);
  const tone = group ? GROUP_CONFIG[group].tone : "lilac";
  const scopeTitle = group ? GROUP_CONFIG[group].label_vi : "Cả 7 nhóm";
  const pace = PACES.find((p) => (p.options as readonly number[]).includes(settings.newPerDay)) ?? PACES[0];
  const change = (patch: Partial<DeckView>) => {
    setLimit(LIST_STEP);
    onView({ ...view, ...patch });
  };

  return (
    <div className="space-y-6" data-tone={tone}>
      <Scenery tone={tone} />
      <section className="toy-card space-y-4 p-5" data-tone="lilac">
        <div className="flex items-center gap-3">
          <Picture emoji="📚" className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">Từ vựng B2</h1>
            <p className="text-slate-700">Flashcard theo 7 nhóm từ loại, tự nhắc ôn sau 1, 3, 7, 14 rồi 30 ngày.</p>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-2 text-center sm:gap-3">
          {[
            { label: "Tổng số từ", value: all.total, tone: "blue" },
            { label: "Đã thuộc", value: all.known, tone: "green" },
            { label: "Cần ôn hôm nay", value: all.due, tone: "yellow" },
          ].map((x) => (
            <div key={x.label} data-tone={x.tone} className="tone-bg flex flex-col-reverse justify-end rounded-3xl px-2 py-3">
              <dt className="text-sm font-semibold text-slate-800">{x.label}</dt>
              <dd className="text-3xl font-extrabold">{x.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Nhịp ôn">
          <span className="font-semibold">Nhịp ôn:</span>
          {PACES.map((p) => <Chip key={p.id} on={pace.id === p.id} onClick={() => pace.id !== p.id && onNewPerDay(p.initial)}>{p.label} ({p.options[0]}–{p.options[p.options.length - 1]})</Chip>)}
          <label className="flex items-center gap-2 text-sm">
            <select className="input w-auto px-3 py-2" value={settings.newPerDay} onChange={(e) => onNewPerDay(Number(e.target.value))}>
              {pace.options.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            từ mới mỗi ngày
          </label>
        </div>
        {daily.length > 0 ? (
          <div className="flex flex-wrap items-center gap-3">
            <button className="toy-btn tone-fill min-h-14 px-7 text-lg" onClick={() => onStart(daily, "Học hôm nay")}>Học hôm nay ({daily.length} thẻ)</button>
            <p className="text-sm text-slate-600">{dailyDue} thẻ ôn, {daily.length - dailyDue} từ mới</p>
          </div>
        ) : (
          <p role="status" className="rounded-2xl bg-mint p-3 text-emerald-900">
            {all.fresh === 0 || newLeftToday(progress, settings.newPerDay, today) === 0 ? "Bạn đã học xong phần hôm nay. Muốn học thêm, hãy chọn một nhóm bên dưới." : "Chưa có thẻ nào cho hôm nay."}
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-extrabold">Chọn nhóm từ</h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <li><GroupTab on={!group} title="Tất cả" subtitle="Cả 7 nhóm" icon="🗃️" tone="lilac" s={all} onClick={() => change({ group: null })} /></li>
          {GROUPS.map((g) => {
            const c = GROUP_CONFIG[g];
            return <li key={g}><GroupTab on={group === g} title={c.label_vi} subtitle={c.label} icon={c.icon} tone={c.tone} s={stats(cards.filter((x) => x.group === g), progress, today)} onClick={() => change({ group: g })} /></li>;
          })}
        </ul>
      </section>

      <section className="toy-card space-y-4 p-5">
        <div>
          <h2 className="text-2xl font-extrabold">{scopeTitle}</h2>
          {group && <p className="text-sm text-slate-600">Hiện có {scope.length} mục, mục tiêu {GROUP_CONFIG[group].target}.</p>}
        </div>
        <div role="group" aria-label="Lọc thẻ" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => <Chip key={f} on={filter === f} onClick={() => change({ filter: f })}>{FILTER_LABEL[f]} ({filterCards(scope, progress, f, today).length})</Chip>)}
        </div>
        {found.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-3">
              <button className="toy-btn tone-fill" onClick={() => onStart(found, scopeTitle)}>Học {found.length} thẻ này</button>
              <button className="toy-btn tone-panel text-slate-900" aria-pressed={view.shuffled} onClick={() => onView({ ...view, shuffled: !view.shuffled })}>🔀 Xáo trộn thẻ: {view.shuffled ? "Bật" : "Tắt"}</button>
            </div>
            <ul className="grid gap-x-6 sm:grid-cols-2">
              {found.slice(0, limit).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 border-b border-slate-100 py-2">
                  <Picture emoji={c.emoji ?? GROUP_CONFIG[c.group].icon} className="h-9 w-9 shrink-0" textClass="w-9 shrink-0 text-3xl" />
                  <span className="min-w-0 flex-1">
                    <span lang="en" className="block font-semibold">{c.word}</span>
                    <span className="block text-sm text-slate-600">{c.meaning_vi}</span>
                  </span>
                  <StatusLabel p={progress[c.id]} today={today} />
                </li>
              ))}
            </ul>
            {found.length > limit && <button className="btn-ghost" onClick={() => setLimit((n) => n + LIST_STEP)}>Hiện thêm ({found.length - limit})</button>}
          </>
        ) : (
          <p className="text-slate-600">{filter === "due" ? "Không có thẻ nào đến hạn ôn hôm nay." : filter === "known" ? "Chưa có thẻ nào được đánh dấu đã thuộc." : filter === "new" ? "Bạn đã học hết các thẻ trong nhóm này." : "Nhóm này chưa có từ nào."}</p>
        )}
      </section>
    </div>
  );
}
