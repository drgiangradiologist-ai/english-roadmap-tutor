/** Says whether a transcription has been compared with a dictionary. */
export function IpaStatus({ source }: { source: string }) {
  if (source === "oxford") return <span className="chip mt-1 whitespace-nowrap bg-mint px-2 py-0.5 text-xs text-emerald-900" title="Đã đối chiếu Oxford Learner's Dictionaries">✓ Oxford</span>;
  if (source === "oxford-bre") return <span className="chip mt-1 whitespace-nowrap bg-lemon px-2 py-0.5 text-xs text-amber-950" title="BrE đã đối chiếu Oxford; AmE chưa đối chiếu">BrE ✓ · AmE chưa đối chiếu</span>;
  if (source === "cmu") return <span className="chip mt-1 whitespace-nowrap bg-lemon px-2 py-0.5 text-xs text-amber-950" title="Giọng Mỹ đã so với từ điển phát âm CMU; giọng Anh chưa đối chiếu">US ✓ CMU · UK chưa đối chiếu</span>;
  return <span className="chip mt-1 whitespace-nowrap bg-slate-100 px-2 py-0.5 text-xs text-slate-700" title="IPA chưa được đối chiếu với từ điển">IPA chưa kiểm chứng</span>;
}
