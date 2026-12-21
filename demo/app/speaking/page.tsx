"use client";
import { useState } from "react";
import { PronunciationDrill } from "@/components/PronunciationDrill";
import { TutorPane } from "@/components/TutorPane";
import { NeedsProfile } from "@demo/lib/NeedsProfile";
import { openLessons } from "@demo/lib/openLessons";
import { units } from "@demo/lib/store";
import { useDemoState } from "@demo/lib/useDemoState";

export default function SpeakingPage() {
  const [state] = useDemoState();
  const [pick, setPick] = useState<string | null>(null);
  if (!state) return null;
  if (!state.profile?.stage) return <NeedsProfile />;
  const candidates = openLessons(state).filter((l) => l.content.speaking_prompts?.length || l.content.roleplay || l.content.minimal_pairs?.length);
  const selected = candidates.find((l) => l.id === pick) ?? candidates.find((l) => l.unit_id === state.profile!.current_unit_id) ?? candidates[0];
  const unit = selected ? units.find((u) => u.id === selected.unit_id) : undefined;
  const drills = selected ? [...(selected.content.speaking_prompts ?? []), ...(selected.content.minimal_pairs ?? []).map((p) => `${p.a}, ${p.b}`)] : [];
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Speaking & Pronunciation Lab</h1>
        <p className="text-sm text-slate-600">Nhận diện giọng nói chạy trong trình duyệt (Chrome/Edge). Âm thanh không được tải lên hay lưu lại.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {candidates.map((l) => <button key={l.id} onClick={() => setPick(l.id)} className={l.id === selected?.id ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{l.title}</button>)}
      </div>
      {selected && unit ? (
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-3">
            <h2 className="font-semibold">Shadowing & phát âm</h2>
            {drills.length ? drills.map((d, i) => <PronunciationDrill key={`${selected.id}-${i}`} target={d} lessonId={selected.id} accent={state.profile!.accent} />) : <p className="text-sm text-slate-500">Bài này chỉ có phần đóng vai.</p>}
          </div>
          <TutorPane key={selected.id} lessonId={selected.id} hasRoleplay={!!selected.content.roleplay} roleplayGoal={selected.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
        </div>
      ) : <p className="text-sm text-slate-500">Chưa có bài nói nào được mở khoá.</p>}
    </div>
  );
}
