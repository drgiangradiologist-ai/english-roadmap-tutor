"use client";
import { useState } from "react";
import { WritingCoach } from "@/components/WritingCoach";
import { NeedsProfile } from "@demo/lib/NeedsProfile";
import { openLessons } from "@demo/lib/openLessons";
import { useDemoState } from "@demo/lib/useDemoState";

export default function WritingPage() {
  const [state] = useDemoState();
  const [pick, setPick] = useState<string | null>(null);
  if (!state) return null;
  if (!state.profile?.stage) return <NeedsProfile />;
  const tasks = openLessons(state).filter((l) => l.content.writing_task);
  const selected = tasks.find((l) => l.id === pick) ?? tasks.find((l) => l.unit_id === state.profile!.current_unit_id) ?? tasks[0];
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Writing Coach</h1>
        <p className="text-sm text-slate-600">Chấm theo tiêu chí, sửa tối đa 3 lỗi trọng tâm, kèm 2 bản viết lại. Bản demo chấm theo quy tắc nên nhận xét còn đơn giản.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tasks.map((l) => <button key={l.id} onClick={() => setPick(l.id)} className={l.id === selected?.id ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{l.title}</button>)}
      </div>
      {selected?.content.writing_task ? <WritingCoach key={selected.id} lessonId={selected.id} task={selected.content.writing_task} /> : <p className="text-sm text-slate-500">Chưa có bài viết nào được mở khoá.</p>}
    </div>
  );
}
