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
      <div className="space-y-3">
        <h1 className="text-3xl font-extrabold">🎙️ Phòng luyện nói</h1>
        <p className="max-w-3xl text-slate-700">Bấm 🎙 rồi nói theo câu mẫu. Ứng dụng so chữ máy nghe được với câu mẫu: đây là <strong>độ nhận diện</strong>, không phải điểm phát âm của giáo viên.</p>
        <p className="max-w-3xl rounded-2xl bg-sky p-3 text-sm text-sky-950">🔒 Ứng dụng không tải lên hay lưu bản ghi âm của bạn. Tuy vậy, trình duyệt (ví dụ Chrome) có thể gửi âm thanh đến máy chủ nhận diện giọng nói của hãng trình duyệt để chuyển thành chữ.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {candidates.map((l) => <button key={l.id} onClick={() => setPick(l.id)} className={l.id === selected?.id ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{l.title}</button>)}
      </div>
      {selected && unit ? (
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-3">
            <h2 className="font-semibold">Shadowing · Kiểm tra độ nhận diện</h2>
            {drills.length ? drills.map((d, i) => <PronunciationDrill key={`${selected.id}-${i}`} target={d} lessonId={selected.id} accent={state.profile!.accent} />) : <p className="text-sm text-slate-600">Bài này chỉ có phần đóng vai.</p>}
          </div>
          <TutorPane key={selected.id} lessonId={selected.id} hasRoleplay={!!selected.content.roleplay} roleplayGoal={selected.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
        </div>
      ) : <p className="text-sm text-slate-600">Chưa có bài nói nào được mở khoá.</p>}
    </div>
  );
}
