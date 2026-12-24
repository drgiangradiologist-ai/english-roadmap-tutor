"use client";
import { useCallback, useState } from "react";
import { vocabB2 } from "@/content/vocab-b2";
import { shuffle } from "@/lib/flashcards/srs";
import { browserStore, type FlashcardStore } from "@/lib/flashcards/storage";
import type { VocabCard } from "@/lib/flashcards/types";
import { DeckDashboard, type DeckView } from "./DeckDashboard";
import { StudySession } from "./StudySession";
import { useFlashcards } from "./useFlashcards";

/** The whole flashcard page: overview, or one study session. */
export function VocabFlashcards({ store = browserStore }: { store?: FlashcardStore }) {
  const { state, saveFailed, setSettings, putCard } = useFlashcards(store);
  const [view, setView] = useState<DeckView>({ group: null, filter: "all", shuffled: false });
  const [study, setStudy] = useState<{ deck: VocabCard[]; title: string } | null>(null);

  const open = useCallback((next: { deck: VocabCard[]; title: string } | null) => {
    setStudy(next);
    if (!next) window.scrollTo({ top: 0 });
  }, []);

  if (!state) return <p className="text-slate-600">Đang tải…</p>;
  return (
    <div className="space-y-4">
      {saveFailed && <p role="alert" className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-900">Trình duyệt không cho lưu dữ liệu, nên tiến độ sẽ mất khi bạn đóng trang này.</p>}
      {study ? (
        <StudySession title={study.title} deck={study.deck} progress={state.progress} accent={state.settings.accent} onAccent={(accent) => setSettings({ accent })} onGrade={putCard} onExit={() => open(null)} />
      ) : (
        <DeckDashboard cards={vocabB2} state={state} view={view} onView={setView} onNewPerDay={(newPerDay) => setSettings({ newPerDay })} onStart={(deck, title) => open({ deck: view.shuffled ? shuffle(deck) : deck, title })} />
      )}
    </div>
  );
}
