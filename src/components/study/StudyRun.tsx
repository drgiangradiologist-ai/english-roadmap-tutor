"use client";
import { useCallback, useMemo, useState } from "react";
import { postApi } from "@/lib/client-api";
import type { CardProgress } from "@/lib/flashcards/srs";
import { SESSION_SIZE, type StudyItem } from "@/lib/srs/queue";
import type { ReviewGrade } from "@/lib/srs/sm2";
import { useFlashcards, usePronunciation } from "../StoresProvider";
import { SaveWarning, Skeleton } from "../ui";
import { StudySession } from "./StudySession";

/** Studies a list of cards in rounds and saves every answer where that kind of card is kept. `items` must not change while it runs. */
export function StudyRun({ title, items, onExit }: { title: string; items: StudyItem[]; onExit: () => void }) {
  const f = useFlashcards();
  const p = usePronunciation();
  const [from, setFrom] = useState(0);
  const { putCard: putWord } = f;
  const { putCard: putPron } = p;
  const save = useCallback(
    (item: StudyItem, grade: ReviewGrade, next: CardProgress | null) => {
      if (item.kind === "srs") return postApi("/api/srs/review", { cardId: item.id, grade }).then((r) => (r.ok ? null : r.message));
      if (next) (item.kind === "b2" ? putWord : putPron)(next);
    },
    [putWord, putPron],
  );
  const progress = useMemo(() => ({ ...f.state?.progress, ...p.state?.cards }), [f.state, p.state]);
  if (!f.state || !p.state) return <Skeleton cards={0} />;

  // The pronunciation page has its own voice and speed.
  const own = items.every((x) => x.kind === "pron") ? p : null;
  const left = Math.max(0, items.length - from - SESSION_SIZE);
  return (
    <div className="space-y-3">
      <SaveWarning show={f.saveFailed || p.saveFailed} />
      <StudySession
        key={from}
        title={title}
        items={items.slice(from, from + SESSION_SIZE)}
        progress={progress}
        accent={own ? p.state.settings.accent : f.state.settings.accent}
        rate={own ? p.state.settings.rate : undefined}
        onAccent={(accent) => (own ?? f).setSettings({ accent })}
        onGrade={save}
        onExit={onExit}
        more={{ count: left, onMore: () => setFrom(from + SESSION_SIZE) }}
      />
    </div>
  );
}
