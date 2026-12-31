"use client";
import { ERROR_TYPES, type ErrorType } from "@/lib/curriculum/types";
import type { VaultError } from "@/lib/today/overview";
import { Chip } from "../Chip";
import { useSessionState } from "../useSessionState";

const TYPE_VI: Record<ErrorType, string> = { pronunciation: "Phát âm", grammar: "Ngữ pháp", collocation: "Kết hợp từ", spelling: "Chính tả" };
const SOURCE_VI: Record<string, string> = { tutor: "Trợ lý", writing: "Bài viết", speaking: "Luyện nói", placement: "Bài xếp lớp", grammar: "Bài ngữ pháp" };

/** Every mistake the learner has made, the most repeated first. */
export function ErrorVault({ errors }: { errors: VaultError[] }) {
  const [{ type, resolved }, set] = useSessionState<{ type: ErrorType | null; resolved: boolean }>("vault", { type: null, resolved: false });
  const shown = errors.filter((e) => (!type || e.error_type === type) && (resolved || !e.resolved)).sort((a, b) => b.occurrences - a.occurrences || b.last_seen_at.localeCompare(a.last_seen_at));
  const hidden = errors.filter((e) => e.resolved).length;
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-2xl font-bold">Sổ lỗi</h2>
        <p className="text-sm text-slate-600">Mỗi lỗi có một thẻ ôn. Nhớ đúng ba lần liền thì lỗi được đánh dấu đã khắc phục.</p>
      </div>
      <div role="group" aria-label="Lọc theo loại lỗi" className="flex flex-wrap gap-2">
        <Chip on={!type} onClick={() => set({ type: null })}>Tất cả</Chip>
        {ERROR_TYPES.map((t) => <Chip key={t} on={type === t} onClick={() => set({ type: t })}>{TYPE_VI[t]}</Chip>)}
        {hidden > 0 && <Chip on={resolved} onClick={() => set({ resolved: !resolved })}>Cả lỗi đã khắc phục ({hidden})</Chip>}
      </div>
      {shown.length ? (
        <ul className="grid gap-2 md:grid-cols-2">
          {shown.map((e) => (
            <li key={e.id} className={`card space-y-1 ${e.resolved ? "opacity-70" : ""}`}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="chip bg-slate-100 text-slate-700">{TYPE_VI[e.error_type]}</span>
                <span className="text-slate-600">{e.occurrences} lần · {SOURCE_VI[e.source] ?? e.source}{e.resolved && " · đã khắc phục"}</span>
              </div>
              <p lang="en"><s className="text-rose-700">{e.original}</s></p>
              <p lang="en" className="font-semibold text-green-700">{e.correction}</p>
              <p className="text-sm text-slate-600">{e.explanation}</p>
              {e.rule && <p className="text-sm text-slate-600">Quy tắc: {e.rule}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-600">{errors.length ? "Không có lỗi nào khớp với bộ lọc này." : "Chưa có lỗi nào. Câu sai khi viết, nói, làm bài ngữ pháp hoặc luyện tập sẽ tự vào đây."}</p>
      )}
    </section>
  );
}
