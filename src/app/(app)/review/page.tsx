import Link from "next/link";
import { ERROR_TYPES, type ErrorType } from "@/lib/curriculum/types";
import { loadLearner } from "@/lib/data";
import { ReviewDeck, type DeckCard } from "./review-deck";

const TYPE_VI: Record<ErrorType, string> = { pronunciation: "Phát âm", grammar: "Ngữ pháp", collocation: "Kết hợp từ", spelling: "Chính tả" };

export default async function ReviewPage({ searchParams }: PageProps<"/review">) {
  const sp = await searchParams;
  const quick = sp.quick === "1";
  const typeFilter = ERROR_TYPES.includes(sp.type as ErrorType) ? (sp.type as ErrorType) : null;
  const showResolved = sp.resolved === "1";
  const { supabase, user } = await loadLearner();

  const { data: cards } = await supabase
    .from("srs_cards")
    .select("id, card_type, front, back, due_at, repetitions")
    .eq("user_id", user.id)
    .lte("due_at", new Date().toISOString())
    .order("due_at")
    .limit(quick ? 10 : 50);

  let vault = supabase
    .from("error_vault")
    .select("id, error_type, original, correction, explanation, rule, occurrences, last_seen_at, resolved, source")
    .eq("user_id", user.id)
    .order("occurrences", { ascending: false })
    .order("last_seen_at", { ascending: false })
    .limit(100);
  if (typeFilter) vault = vault.eq("error_type", typeFilter);
  if (!showResolved) vault = vault.eq("resolved", false);
  const { data: errors } = await vault;

  const filterHref = (t: ErrorType | null) => {
    const p = new URLSearchParams();
    if (t) p.set("type", t);
    if (showResolved) p.set("resolved", "1");
    const q = p.toString();
    return `/review${q ? `?${q}` : ""}`;
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Ôn tập ngắt quãng {quick && <span className="text-base font-normal text-slate-600">(nhanh · 10 thẻ)</span>}</h1>
        <ReviewDeck cards={(cards ?? []) as DeckCard[]} />
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Sổ lỗi (Error Vault)</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link href={filterHref(null)} className={!typeFilter ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>Tất cả</Link>
          {ERROR_TYPES.map((t) => (
            <Link key={t} href={filterHref(t)} className={typeFilter === t ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{TYPE_VI[t]}</Link>
          ))}
          <Link href={`/review?${new URLSearchParams({ ...(typeFilter ? { type: typeFilter } : {}), ...(showResolved ? {} : { resolved: "1" }) }).toString()}`} className="ml-auto text-slate-600 underline">
            {showResolved ? "Ẩn lỗi đã khắc phục" : "Hiện cả lỗi đã khắc phục"}
          </Link>
        </div>
        {errors?.length ? (
          <ul className="space-y-2">
            {errors.map((e) => (
              <li key={e.id} className={`card text-sm ${e.resolved ? "opacity-60" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="chip bg-slate-100 text-slate-700">{TYPE_VI[e.error_type as ErrorType]}</span>
                  <span className="text-sm text-slate-600">lặp {e.occurrences}× · {e.source}{e.resolved && " · đã khắc phục"}</span>
                </div>
                <p className="mt-1"><s className="text-rose-700">{e.original}</s> → <strong className="text-green-700">{e.correction}</strong></p>
                <p className="text-slate-600">{e.explanation}</p>
                {e.rule && <p className="text-sm text-slate-600">Quy tắc: {e.rule}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-600">Chưa có lỗi nào ở mục này. Lỗi từ AI Tutor, Writing Coach và Speaking Lab sẽ tự động xuất hiện ở đây.</p>
        )}
      </section>
    </div>
  );
}
