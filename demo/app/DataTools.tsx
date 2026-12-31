"use client";
import { useRef, useState } from "react";
import { notifyStorage } from "@/components/useStoredState";
import { downloadJson } from "@demo/lib/download";
import { exportState, importState, loadBroken, parseImport, reset, type DemoState } from "@demo/lib/store";

/** Backup, restore and delete the demo's saved progress. Destructive actions ask first. */
export function DataTools({ hasData, onChange }: { hasData: boolean; onChange: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, setPending] = useState<DemoState | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  // Read when the panel is shown, which is only after the browser storage has been read.
  const [broken] = useState(loadBroken);

  function download(content: string, name: string, done: string) {
    downloadJson(content, name);
    setMessage({ ok: true, text: done });
  }
  /** The stores in the layout keep a copy of the progress, which is out of date now. */
  function changed() {
    notifyStorage();
    onChange();
  }
  const backup = () => download(exportState(), "ert-tien-do", "Đã tải tệp tiến độ về máy.");

  async function pick(file: File) {
    setMessage(null);
    try {
      const state = parseImport(await file.text());
      if (hasData) setPending(state);
      else apply(state);
    } catch (e) {
      setMessage({ ok: false, text: (e as Error).message });
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function apply(state: DemoState) {
    setPending(null);
    try {
      importState(state);
    } catch {
      return setMessage({ ok: false, text: "Trình duyệt không cho lưu dữ liệu, nên tệp chưa được nhập. Tiến độ cũ vẫn còn nguyên." });
    }
    changed();
    setMessage({ ok: true, text: `Đã nhập: ${state.progress.length} bài, ${state.grammar?.length ?? 0} chủ điểm ngữ pháp, ${Object.keys(state.flashcards?.progress ?? {}).length} từ B2, ${Object.keys(state.pronunciation?.lessons ?? {}).length} bài phát âm, ${state.cards.length} thẻ ôn, ${state.errors.length} lỗi.` });
  }

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-bold">Dữ liệu của bạn</h2>
      <p className="text-sm text-slate-600">Tiến độ chỉ lưu trong trình duyệt này. Hãy tải tệp sao lưu để chuyển sang máy khác hoặc phòng khi xoá dữ liệu trình duyệt.</p>
      <div className="flex flex-wrap gap-2">
        <button className="btn-ghost" disabled={!hasData} onClick={backup}>⬇️ Xuất tiến độ (JSON)</button>
        <button className="btn-ghost" onClick={() => fileRef.current?.click()}>⬆️ Nhập tiến độ</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => e.target.files?.[0] && void pick(e.target.files[0])} />
        {hasData && !confirmDelete && <button className="btn-ghost text-rose-700" onClick={() => setConfirmDelete(true)}>🗑 Xoá dữ liệu demo</button>}
      </div>

      {broken && (
        <div className="space-y-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
          <p>Một phần dữ liệu cũ từng không đọc được. Bản gốc được giữ lại, bạn có thể tải về để nhờ khôi phục.</p>
          <button className="btn-ghost" onClick={() => download(broken, "ert-du-lieu-loi", "Đã tải bản dữ liệu gốc về máy.")}>⬇️ Tải bản gốc</button>
        </div>
      )}

      {pending && (
        <div role="alertdialog" aria-label="Xác nhận ghi đè" className="space-y-2 rounded-2xl border-2 border-amber-300 bg-amber-50 p-3 text-sm">
          <p>Nhập tệp này sẽ <strong>thay thế</strong> tiến độ hiện có trong trình duyệt ({pending.progress.length} bài, {pending.cards.length} thẻ ôn trong tệp). Nên xuất bản sao lưu trước.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" onClick={() => apply(pending)}>Thay thế</button>
            <button className="btn-ghost" onClick={() => setPending(null)}>Huỷ</button>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div role="alertdialog" aria-label="Xác nhận xoá" className="space-y-2 rounded-2xl border-2 border-rose-300 bg-rose-50 p-3 text-sm">
          <p>Xoá toàn bộ hồ sơ, tiến độ, thẻ ôn và sổ lỗi trong trình duyệt này? <strong>Không thể hoàn tác</strong> nếu bạn chưa xuất tệp sao lưu.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-ghost" onClick={backup}>Xuất sao lưu trước</button>
            <button className="btn-primary bg-rose-600 hover:bg-rose-700" onClick={() => { reset(); setConfirmDelete(false); changed(); setMessage({ ok: true, text: "Đã xoá dữ liệu demo." }); }}>Xoá hẳn</button>
            <button className="btn-ghost" onClick={() => setConfirmDelete(false)}>Huỷ</button>
          </div>
        </div>
      )}

      {message && <p role="status" className={`text-sm ${message.ok ? "text-emerald-700" : "text-rose-700"}`}>{message.text}</p>}
    </section>
  );
}
