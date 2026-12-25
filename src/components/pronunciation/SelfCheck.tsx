"use client";
import { useState } from "react";
import type { LessonRecord } from "@/lib/pronunciation/storage";

/** Self-assessment list and a free note. The note is saved when the field loses focus. */
export function SelfCheck({ items, record, onChange }: { items: string[]; record: LessonRecord; onChange: (patch: Partial<LessonRecord>) => void }) {
  const [note, setNote] = useState(record.note);
  const ticked = record.checks.filter((i) => i < items.length).length;
  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {items.map((t, i) => (
          <li key={t}>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-slate-200 p-3 hover:border-brand-200">
              <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand-600" checked={record.checks.includes(i)} onChange={(e) => onChange({ checks: e.target.checked ? [...record.checks, i] : record.checks.filter((x) => x !== i) })} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="text-sm text-slate-600">Đã đạt {ticked}/{items.length}. Đây là bạn tự chấm, không phải điểm phát âm của máy.</p>
      <label className="block space-y-1">
        <span className="text-sm font-semibold">Ghi chú của tôi</span>
        <textarea className="input" rows={3} maxLength={2000} placeholder="Ví dụ: hay quên /z/ ở lungs, findings…" value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note !== record.note && onChange({ note })} />
      </label>
    </div>
  );
}
