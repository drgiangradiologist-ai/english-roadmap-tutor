"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Opens the search page; so does the "/" key, except while typing or studying. */
export function SearchButton({ active }: { active: boolean }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest("input, select, textarea, dialog") || document.documentElement.dataset.focus) return;
      e.preventDefault();
      router.push("/search");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  return (
    <Link href="/search" aria-label="Tìm kiếm" aria-current={active ? "page" : undefined} title="Tìm kiếm (phím /)" className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-slate-200 bg-white text-lg transition hover:bg-brand-50">
      <span aria-hidden>🔎</span>
    </Link>
  );
}
