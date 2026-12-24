"use client";
import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/lib/theme";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const isDark = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  function toggle() {
    const next = !dark;
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
    listeners.forEach((fn) => fn());
  }
  return (
    <button type="button" onClick={toggle} aria-pressed={dark} aria-label="Chế độ tối" title={dark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"} className="grid h-10 w-10 place-items-center rounded-2xl border-2 border-slate-200 bg-white text-lg transition hover:bg-brand-50">
      <span aria-hidden>{dark ? "☀️" : "🌙"}</span>
    </button>
  );
}
