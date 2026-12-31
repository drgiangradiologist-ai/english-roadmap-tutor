"use client";
import Link from "next/link";
import type { LearnerProfileRow, LessonRow, UnitRow } from "@/lib/curriculum/types";
import { PronunciationDrill } from "../PronunciationDrill";
import { TutorPane } from "../TutorPane";
import { EmptyState } from "../ui";
import { useLessonPick } from "./LessonPicker";

/** `lessons` are the ones the learner may open. */
export function SpeakingView({ profile, units, lessons, lessonId }: { profile: LearnerProfileRow; units: UnitRow[]; lessons: LessonRow[]; lessonId?: string }) {
  const { selected, picker } = useLessonPick(lessons.filter((l) => l.content.speaking_prompts?.length || l.content.roleplay || l.content.minimal_pairs?.length), profile.current_unit_id, lessonId);
  const unit = units.find((u) => u.id === selected?.unit_id);
  const drills = [...(selected?.content.speaking_prompts ?? []), ...(selected?.content.minimal_pairs ?? []).map((p) => `${p.a}, ${p.b}`)];
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <Link href="/practice" className="text-sm text-slate-600 hover:underline">← Luyện tập</Link>
        <h1 className="text-3xl font-extrabold">🎙️ Phòng luyện nói</h1>
        <p className="max-w-3xl text-slate-700">Bấm 🎙 rồi nói theo câu mẫu. Ứng dụng so chữ máy nghe được với câu mẫu: đây là <strong>độ nhận diện</strong>, không phải điểm phát âm của giáo viên.</p>
        <p className="max-w-3xl rounded-2xl bg-sky p-3 text-sm text-sky-950">🔒 Ứng dụng không tải lên hay lưu bản ghi âm của bạn. Tuy vậy, trình duyệt (ví dụ Chrome) có thể gửi âm thanh đến máy chủ nhận diện giọng nói của hãng trình duyệt để chuyển thành chữ.</p>
      </div>
      {picker}
      {selected && unit ? (
        <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-3">
            <h2 className="font-semibold">Shadowing · Kiểm tra độ nhận diện</h2>
            {drills.length ? drills.map((d, i) => <PronunciationDrill key={`${selected.id}-${i}`} target={d} lessonId={selected.id} accent={profile.accent} />) : <p className="text-sm text-slate-600">Bài này chỉ có phần đóng vai.</p>}
          </div>
          <TutorPane key={selected.id} lessonId={selected.id} hasRoleplay={!!selected.content.roleplay} roleplayGoal={selected.content.roleplay?.learner_goal ?? null} stage={unit.stage} />
        </div>
      ) : (
        <EmptyState icon="🎙️" title="Chưa có bài nói nào được mở khoá."><Link href="/roadmap" className="btn-primary">Về lộ trình</Link></EmptyState>
      )}
    </div>
  );
}
