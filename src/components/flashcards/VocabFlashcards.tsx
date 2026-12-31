"use client";
import { useState } from "react";
import { vocabB2 } from "@/content/vocab-b2";
import { shuffle, type Filter } from "@/lib/flashcards/srs";
import type { GroupId, TopicId, VocabCard } from "@/lib/flashcards/types";
import { b2Item, type StudyItem } from "@/lib/srs/queue";
import { useFlashcards } from "../StoresProvider";
import { StudyRun } from "../study/StudyRun";
import { SaveWarning, Skeleton } from "../ui";
import { useSessionState } from "../useSessionState";
import { DeckDashboard } from "./DeckDashboard";

export interface DeckView {
  group: GroupId | null;
  topic: TopicId | null;
  filter: Filter;
  shuffled: boolean;
}

/** The whole flashcard page: overview, or one study run. */
export function VocabFlashcards() {
  const { state, saveFailed, setSettings } = useFlashcards();
  const [view, setView] = useSessionState<DeckView>("vocabulary", { group: null, topic: null, filter: "all", shuffled: false });
  const [run, setRun] = useState<{ items: StudyItem[]; title: string } | null>(null);

  if (!state) return <Skeleton cards={8} />;
  if (run) return <StudyRun title={run.title} items={run.items} onExit={() => { setRun(null); window.scrollTo({ top: 0 }); }} />;
  const start = (deck: VocabCard[], title: string) => setRun({ items: (view.shuffled ? shuffle(deck) : deck).map(b2Item), title });
  return (
    <div className="space-y-4">
      <SaveWarning show={saveFailed} />
      <DeckDashboard cards={vocabB2} state={state} view={view} onView={setView} onNewPerDay={(newPerDay) => setSettings({ newPerDay })} onStart={start} />
    </div>
  );
}
